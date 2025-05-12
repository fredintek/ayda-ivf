import { PartialType } from '@nestjs/mapped-types';
import { CreateTreatmentDto } from './createTreament.dto';

export class UpdateTreatmentDto extends PartialType(CreateTreatmentDto) {}
