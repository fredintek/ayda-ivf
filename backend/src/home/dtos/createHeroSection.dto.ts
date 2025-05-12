import { Transform } from 'class-transformer';
import { IsNotEmpty, IsOptional } from 'class-validator';
import { TranslatableText } from 'src/page/page.entity';
import {
  IsTranslatableText,
  transformJsonStringToObject,
} from 'src/utils/helpers';

export class CreateHeroSectionDto {
  // title
  @IsTranslatableText()
  @Transform(transformJsonStringToObject)
  @IsNotEmpty()
  title: TranslatableText;

  //short text
  @IsTranslatableText()
  @Transform(transformJsonStringToObject)
  @IsNotEmpty()
  shortText: TranslatableText;

  //weekdays hours
  @IsTranslatableText()
  @Transform(transformJsonStringToObject)
  @IsNotEmpty()
  weekdayHours: TranslatableText;

  //weekend hours
  @IsTranslatableText()
  @Transform(transformJsonStringToObject)
  @IsOptional()
  weekendHours?: TranslatableText;
}
