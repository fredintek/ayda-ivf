import { Transform } from 'class-transformer';
import { IsNotEmpty } from 'class-validator';
import { TranslatableText } from 'src/page/page.entity';
import {
  IsTranslatableText,
  transformJsonStringToObject,
} from 'src/utils/helpers';

export class CreateHomeTreatmentDto {
  // title
  @IsTranslatableText()
  @Transform(transformJsonStringToObject)
  @IsNotEmpty()
  treatmentSubTitle: TranslatableText;

  //short text
  @IsTranslatableText()
  @Transform(transformJsonStringToObject)
  @IsNotEmpty()
  treatmentTitle: TranslatableText;

  //weekdays hours
  @IsTranslatableText()
  @Transform(transformJsonStringToObject)
  @IsNotEmpty()
  treatmentDescription: TranslatableText;
}
