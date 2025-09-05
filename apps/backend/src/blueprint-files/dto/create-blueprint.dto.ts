import { Type } from 'class-transformer';
import { IsArray, IsOptional, IsString, ValidateNested } from 'class-validator';
import { BlueprintFileDto } from 'src/takeoff/dto/blue-print-file.dto';

export class CreateBluePrintDto {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => BlueprintFileDto)
  blueprintFiles: BlueprintFileDto[];
}
