import { Transform } from 'class-transformer';
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { TranslatableText } from 'src/page/page.entity';
import {
  IsTranslatableText,
  transformJsonStringToObject,
} from 'src/utils/helpers';

export class CreateInfoSectionDto {
  // address
  @IsTranslatableText()
  @Transform(transformJsonStringToObject)
  @IsNotEmpty()
  address: TranslatableText;

  // phone
  @IsString()
  @IsNotEmpty()
  phone: string;

  // email
  @IsString()
  @IsNotEmpty()
  email: string;

  // facebook
  @IsString()
  @IsOptional()
  facebook: string;

  // instagram
  @IsString()
  @IsOptional()
  instagram: string;

  // youtube
  @IsString()
  @IsOptional()
  youtube: string;
}
