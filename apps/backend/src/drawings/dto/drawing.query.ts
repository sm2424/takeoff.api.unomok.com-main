import { IsOptional, IsString, IsNumber } from 'class-validator';
import { Type } from 'class-transformer';

export class DrawingQuery {
  @IsOptional()
  @IsString()
  blueprintImageId?: string;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  componentId?: number;
}
