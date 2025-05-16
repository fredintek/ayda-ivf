import { PartialType } from '@nestjs/mapped-types';
import { CreateHomeTreatmentDto } from './createHomeTreatment.dto';

export class UpdateHomeTreatmentDto extends PartialType(
  CreateHomeTreatmentDto,
) {}
