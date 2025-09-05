import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { PaginationService } from '../pagination/pagination.service';
import { DrawingLogQueryDto } from './dto/drawing-log-query.dto';
import { CreateDrawingLogDto } from './dto/create-drawing-log.dto';
import { PaginatedResult } from '../pagination/pagination.result';
import { DrawingLog } from 'prisma/app/generated/prisma/client';

@Injectable()
export class DrawingLogsService {
  constructor(
    private prisma: PrismaService,
    private paginationService: PaginationService,
  ) {}

  async listDrawingLogs(
    query: DrawingLogQueryDto,
  ): Promise<PaginatedResult<DrawingLog>> {
    const where = {
      image: {
        blueprintFileId: query.blueprintFileId,
      },
      ...(query.blueprintImageId && {
        blueprintImageId: query.blueprintImageId,
      }),
      ...(query.action && { action: query.action }),
      ...((query.startDate || query.endDate) && {
        createdAt: {
          ...(query.startDate && { gte: query.startDate }),
          ...(query.endDate && { lte: query.endDate }),
        },
      }),
    };

    return this.paginationService.paginate<DrawingLog>('drawingLog', {
      where,
      orderBy: { createdAt: 'desc' },
      page: query.page,
      perPage: query.perPage,
      include: {
        image: {
          select: {
            id: true,
            pageNumber: true,
            scale: true,
            dimensions: true,
          },
        },
      },
    });
  }

  async logDrawingAction(dto: CreateDrawingLogDto): Promise<DrawingLog> {
    return this.prisma.drawingLog.create({
      data: {
        blueprintImageId: dto.blueprintImageId,
        userId: dto.userId,
        action: dto.action,
        drawingId: dto.drawingId,
        componentId: dto.componentId,
        componentName: dto.componentName,
        isUsingComponent: dto.isUsingComponent,
        drawingMetadata: dto.drawingMetadata,
        componentMetadata: dto.componentMetadata,
      },
      include: {
        image: true,
      },
    });
  }
}
