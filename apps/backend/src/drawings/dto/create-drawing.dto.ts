import {
  IsNotEmpty,
  IsOptional,
  IsString,
  IsNumber,
  IsObject,
} from 'class-validator';

export class CreateDrawingDto {
  @IsNotEmpty()
  @IsString()
  blueprintImageId: string;

  @IsOptional()
  @IsNumber()
  componentId?: number;

  @IsOptional()
  @IsObject()
  config?: Record<string, any>;
}
