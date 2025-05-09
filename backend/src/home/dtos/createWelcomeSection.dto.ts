import { Transform } from 'class-transformer';
import { IsNotEmpty, IsString } from 'class-validator';
import { TranslatableText } from 'src/page/page.entity';
import { IsTranslatableText } from 'src/utils/helpers';

export class CreateWelcomeSectionDto {
  //welcomeFullName
  @IsString()
  @IsNotEmpty()
  welcomeFullName: string;

  // welcomeOccupation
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
  welcomeOccupation: TranslatableText;

  // welcomeDescription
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
  welcomeDescription: TranslatableText;
}
