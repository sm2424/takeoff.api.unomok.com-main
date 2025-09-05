import { IsOptional, IsString } from 'class-validator';

export class BlueprintImageUpdateDto {
  @IsOptional()
  scale?: any;

  @IsOptional()
  dimensions?: any;
}
