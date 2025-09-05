import { IsNotEmpty } from 'class-validator';

export class FileUploadDto {
  @IsNotEmpty()
  file_url: string;

  @IsNotEmpty()
  id: number;
}
