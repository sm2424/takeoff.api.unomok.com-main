import {
  IsString,
  IsNotEmpty,
  IsEnum,
  IsDate,
  IsOptional,
} from 'class-validator';
import { Type } from 'class-transformer';
import { PaginateQuery } from '../../pagination/pagination.query';
import { DrawingLogAction } from 'prisma/app/generated/prisma/client';

export class DrawingLogQueryDto extends PaginateQuery {
  @IsString()
  @IsNotEmpty()
  blueprintFileId: string;

  @IsOptional()
  @IsString()
  blueprintImageId?: string;

  @IsEnum(DrawingLogAction)
  @IsOptional()
  action?: DrawingLogAction;

  @IsDate()
  @IsOptional()
  @Type(() => Date)
  startDate?: Date;

  @IsDate()
  @IsOptional()
  @Type(() => Date)
  endDate?: Date;
}
