import { PartialType } from '@nestjs/mapped-types';
import { CreateLocationSectionDto } from './createLocationSection.dto';

export class UpdateLocationSectionDto extends PartialType(
  CreateLocationSectionDto,
) {}
