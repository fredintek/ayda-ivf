import {
  IsBoolean,
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';
import { PageTypeEnum, TranslatableText } from '../page.entity';
import { IsTranslatableText } from 'src/utils/helpers';
export class CreateTreatmentDto {
  @IsNotEmpty()
  @IsNumber()
  price: number;

  @IsNotEmpty()
  @IsTranslatableText()
  priceType: TranslatableText;

  @IsOptional()
  @IsBoolean()
  isPublish: boolean;
}

export class CreatePageDto {
  @IsNotEmpty()
  @IsTranslatableText()
  title: TranslatableText;

  @IsNotEmpty()
  @IsEnum(PageTypeEnum)
  type: PageTypeEnum;

  @IsOptional()
  @IsNumber()
  parentPageId?: number;

  @IsOptional()
  @ValidateNested()
  @Type(() => CreateTreatmentDto)
  treatment?: CreateTreatmentDto;
}
