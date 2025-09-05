import {
  IsString,
  IsNotEmpty,
  IsEnum,
  IsNumber,
  IsOptional,
  IsBoolean,
  IsObject,
} from 'class-validator';
import { DrawingLogAction } from 'prisma/app/generated/prisma/client';

export class CreateDrawingLogDto {
  @IsString()
  @IsNotEmpty()
  blueprintImageId: string;

  @IsString()
  @IsNotEmpty()
  userId: string;

  @IsEnum(DrawingLogAction)
  action: DrawingLogAction;

  @IsNumber()
  @IsOptional()
  drawingId?: number;

  @IsNumber()
  @IsOptional()
  componentId?: number;

  @IsString()
  @IsOptional()
  componentName?: string;

  @IsBoolean()
  @IsOptional()
  isUsingComponent?: boolean;

  @IsObject()
  @IsOptional()
  drawingMetadata?: Record<string, any>;

  @IsObject()
  @IsOptional()
  componentMetadata?: Record<string, any>;
}
