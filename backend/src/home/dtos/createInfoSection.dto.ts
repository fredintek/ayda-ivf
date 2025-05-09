import { Transform } from 'class-transformer';
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { TranslatableText } from 'src/page/page.entity';
import { IsTranslatableText } from 'src/utils/helpers';

export class CreateInfoSectionDto {
  // address
  @IsTranslatableText()
  @Transform(({ value }) => {
    // Check if the value is a string and parse it as JSON
    if (typeof value === 'string') {
      try {
        return JSON.parse(value);
      } catch (e) {
        return {}; // Return empty object if parsing fails
      }
    }
    return value; // Return as-is if it's already an object
  })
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
