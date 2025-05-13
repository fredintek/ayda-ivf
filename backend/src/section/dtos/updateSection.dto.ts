import { PartialType } from '@nestjs/mapped-types';
import { CreateSectionDto } from './createSection.dto';

export class UpdateSectionDto extends PartialType(CreateSectionDto) {}

export type UpdateSectionDtoWithFiles = UpdateSectionDto & {
  files: Express.Multer.File[];
};
