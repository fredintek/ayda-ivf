import { Transform } from 'class-transformer';
import { IsNotEmpty, IsOptional } from 'class-validator';
import { TranslatableText } from 'src/page/page.entity';
import { IsTranslatableText } from 'src/utils/helpers';

export class CreateHeroSectionDto {
  // title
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
  title: TranslatableText;

  //short text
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
  shortText: TranslatableText;

  //weekdays hours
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
  weekdayHours: TranslatableText;

  //weekend hours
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
  @IsOptional()
  weekendHours?: TranslatableText;
}
