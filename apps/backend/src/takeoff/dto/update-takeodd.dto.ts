import { PartialType } from '@nestjs/mapped-types';
import { CreateTakeoffDto } from './create-takeoff.dto';

export class UpdateTakeoffDto extends PartialType(CreateTakeoffDto) {}
