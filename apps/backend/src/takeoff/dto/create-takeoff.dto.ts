import {
  IsDate,
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';
import { Transform, Type } from 'class-transformer';
import { TakeoffStatus } from 'prisma/app/generated/prisma/client';

export class CreateTakeoffDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsDate()
  @Type(() => Date)
  @IsOptional()
  submissionDate?: Date;

  @IsNumber()
  @IsOptional()
  @Transform(({ value }) =>
    value !== undefined ? parseFloat(value) : undefined,
  )
  quotedPrice?: number;

  @IsDate()
  @Type(() => Date)
  @IsOptional()
  dueDate?: Date;

  @IsEnum(TakeoffStatus)
  @IsOptional()
  status?: TakeoffStatus;

  @IsString()
  @IsOptional()
  ai_system_prompt?: string;
}
