import { PartialType } from '@nestjs/mapped-types';
import { CreateHeroSectionDto } from './createHeroSection.dto';

export class UpdateHeroSectionDto extends PartialType(CreateHeroSectionDto) {}
