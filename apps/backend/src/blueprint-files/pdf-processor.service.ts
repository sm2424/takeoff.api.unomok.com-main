import { Process, Processor } from '@nestjs/bull';
import { Injectable } from '@nestjs/common';
import { Job } from 'bull';
import { PrismaService } from '../prisma/prisma.service';
import { FileUploadService } from '../file-upload/file-upload.service';
import { fromBuffer, fromPath } from 'pdf2pic';
import { GetObjectCommand } from '@aws-sdk/client-s3';
import { ConversionStatus } from 'prisma/app/generated/prisma/client';
import * as fs from 'fs/promises';

interface PdfProcessJob {
  blueprintFileId: string;
  awsKey: string;
  startPage: number;
  endPage: number;
  uploaderId: string;
  fileName: string;
}

@Injectable()
@Processor('pdf-processing')
export class PdfProcessorService {
  constructor(
    private readonly prismaService: PrismaService,
    private readonly fileUploadService: FileUploadService,
  ) {}

  @Process('convert-pdf-batch')
  async processPdfBatch(job: Job<PdfProcessJob>) {
    const {
      blueprintFileId,
      awsKey,
      startPage,
      endPage,
      uploaderId,
      fileName,
    } = job.data;

    const checkIfPagesExist = await this.checkIfPagesExist(
      blueprintFileId,
      startPage,
      endPage,
    );

    if (checkIfPagesExist) {
      await job.progress(100);
      return {
        success: true,
        message: `Pages ${startPage} to ${endPage} already processed`,
      };
    }
    let tempDir = `./tmp/pdf-conversion-${Date.now()}`;
    try {
      // Get the file from S3
      const s3Client = this.fileUploadService['getS3Client']();
      const getObjectCommand = new GetObjectCommand({
        Bucket: this.fileUploadService['getPublicBucketName'](),
        Key: awsKey,
      });

      const response = await s3Client.send(getObjectCommand);
      const pdfBufferArray = await response.Body.transformToByteArray();
      const pdfBuffer = Buffer.from(pdfBufferArray);

      await job.progress(20);
      console.log('PDF file fetched from S3, starting image conversion...');

      // Create converter instance
      const convert = fromBuffer(pdfBuffer, {
        density: 300,
        quality: 100,
        format: 'png',
        width: 2480, // A4 width at 300 DPI
        height: 3508, // A4 height at 300 DPI
        preserveAspectRatio: true,
      });

      const converstionStartedAt = Date.now();
      console.log(
        `Conversion started at ${new Date(converstionStartedAt).toISOString()}`,
      );

      const pageNumbersInRange = this.range(startPage, endPage);
      const convertedImages = await convert.bulk(pageNumbersInRange, {
        responseType: 'buffer',
      });
      const conversionDuration = Date.now() - converstionStartedAt;

      console.log(`Conversion completed in ${conversionDuration} ms`);
      console.log(`Converted pages ${startPage} to ${endPage} to images.`);

      await job.progress(50);

      console.log('Images converted, uploading to S3...');
      const uploadStartTime = Date.now();
      const uploadFiles = convertedImages.map(async (img, index) => {
        // const cleanBase64Image = this.cleanBase64(img.buffer);
        const filename = `${this.getFileName(fileName)}_page_${img.page}.png`;
        // const imageBuffer = Buffer.from(cleanBase64Image, 'base64');
        return {
          uploadResponse: await this.fileUploadService.uploadPublicFile(
            img.buffer,
            filename,
            uploaderId,
          ),
          pageNumber: img.page,
        };
      });
      const uploadedImages = await Promise.all(uploadFiles);
      const uploadDuration = Date.now() - uploadStartTime;
      console.log(`Uploaded images in ${uploadDuration} ms`);

      await job.progress(75);
      console.log('Images uploaded to S3, creating database records...');

      const blueprintImages = uploadedImages.map((result) => ({
        blueprintFileId,
        filename: result.uploadResponse['file_name'],
        path: result.uploadResponse['file_url'],
        awsKey: result.uploadResponse['key'],
        pageNumber: result.pageNumber,
        scale: {
          num_metric: 1,
          num_unit: 'inch',
          den_metric: 8,
          den_unit: 'ft',
        },
        dimensions: {
          width: 36,
          height: 24,
          unit: 'inch',
        },
      }));

      await this.prismaService.blueprintImage.createMany({
        data: blueprintImages,
      });

      // Check conversion status for the blueprint file and takeoff
      const blueprintFile = await this.prismaService.blueprintFiles.findUnique({
        where: { id: blueprintFileId },
        include: { takeoff: true },
      });

      if (blueprintFile) {
        const allPagesConverted = await this.checkIfPagesExist(
          blueprintFileId,
          1,
          blueprintFile.totalPages,
        );

        if (allPagesConverted) {
          const takeoff = await this.prismaService.takeoff.findUnique({
            where: { id: blueprintFile.takeoff.id },
            include: {
              blueprintFiles: {
                include: {
                  blueprintImages: true,
                },
              },
            },
          });

          if (takeoff) {
            const allBlueprintsConverted = takeoff.blueprintFiles.every(
              (bf) =>
                bf.totalPages && bf.blueprintImages.length === bf.totalPages,
            );

            if (allBlueprintsConverted) {
              await this.prismaService.takeoff.update({
                where: { id: takeoff.id },
                data: { conversionStatus: ConversionStatus.completed },
              });
              console.log(`All blueprints converted for takeoff ${takeoff.id}`);
            }
          }
        }
      }

      await job.progress(100);
      return {
        success: true,
        message: `Processed pages ${startPage} to ${endPage}`,
      };
    } catch (error) {
      console.error(`Error processing PDF batch: ${error.message}`);
      console.error(error.stack);
      await job.moveToFailed({ message: error.message }, true);

      // Update takeoff status to failed on error
      const blueprintFile = await this.prismaService.blueprintFiles.findUnique({
        where: { id: blueprintFileId },
        include: { takeoff: true },
      });

      if (blueprintFile) {
        await this.prismaService.takeoff.update({
          where: { id: blueprintFile.takeoff.id },
          data: { conversionStatus: 'failed' },
        });
        console.log(
          `Updated takeoff ${blueprintFile.takeoff.id} status to failed`,
        );
      }

      throw new Error(`PDF processing failed: ${error.message}`);
    } finally {
      if (tempDir) {
        try {
          await fs.rm(tempDir, { recursive: true, force: true });
        } catch (error) {
          console.error(
            `Failed to remove temporary directory: ${error.message}`,
          );
        }
      }
    }
  }

  private getFileName(fileName: string) {
    const extension = fileName.split('.').pop();
    return fileName.replace(`.${extension}`, '');
  }

  private async checkIfPagesExist(
    blueprintFileId: string,
    startPage: number,
    endPage: number,
  ): Promise<boolean> {
    const existingImages = await this.prismaService.blueprintImage.findMany({
      where: {
        blueprintFileId,
        pageNumber: {
          gte: startPage,
          lte: endPage,
        },
      },
    });
    return existingImages.length === endPage - startPage + 1;
  }

  private cleanBase64(base64: string): string {
    base64 = base64.replace(/^data:.*;base64,/, '');
    base64 = base64.replace(/\s/g, '');
    return base64;
  }

  private range(startPage: number, endPage: number): number[] {
    return Array.from(
      { length: endPage - startPage + 1 },
      (_, i) => startPage + i,
    );
  }
}
