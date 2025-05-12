import {
  IsBoolean,
  IsInt,
  IsNotEmpty,
  IsPositive,
  IsString,
} from 'class-validator';
import { TranslatableText } from 'src/page/page.entity';
import { IsTranslatableText } from 'src/utils/helpers';

export class CreateTreatmentDto {
  @IsTranslatableText()
  @IsNotEmpty()
  title: TranslatableText;

  @IsNotEmpty()
  @IsInt()
  @IsPositive()
  price: number;

  @IsTranslatableText()
  @IsNotEmpty()
  priceType: TranslatableText;

  @IsNotEmpty()
  @IsBoolean()
  isPublish: boolean;
}
