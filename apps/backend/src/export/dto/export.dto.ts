import { IsEnum, IsOptional, IsString } from 'class-validator';

export class ExportComponentsDto {
  @IsEnum(['current-page', 'aggregate'])
  measurementView: 'current-page' | 'aggregate';

  @IsOptional()
  @IsString()
  blueprintImageId?: string;
}
