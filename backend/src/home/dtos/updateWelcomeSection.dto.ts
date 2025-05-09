import { PartialType } from '@nestjs/mapped-types';
import { CreateWelcomeSectionDto } from './createWelcomeSection.dto';

export class UpdateWelcomeSectionDto extends PartialType(
  CreateWelcomeSectionDto,
) {}
