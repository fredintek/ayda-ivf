import { PartialType } from '@nestjs/mapped-types';
import { CreatePageDto } from './createPage.dto';

export class UpdatePageDto extends PartialType(CreatePageDto) {}
