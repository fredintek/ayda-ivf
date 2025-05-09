import { PartialType } from '@nestjs/mapped-types';
import { CreateInfoSectionDto } from './createInfoSection.dto';

export class UpdateInfoSectionDto extends PartialType(CreateInfoSectionDto) {}
