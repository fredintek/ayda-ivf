import { Transform } from 'class-transformer';
import { IsNotEmpty, IsString } from 'class-validator';
import { TranslatableText } from 'src/page/page.entity';
import {
  IsTranslatableText,
  transformJsonStringToObject,
} from 'src/utils/helpers';

export class CreateWelcomeSectionDto {
  //welcomeFullName
  @IsString()
  @IsNotEmpty()
  welcomeFullName: string;

  // welcomeOccupation
  @IsTranslatableText()
  @Transform(transformJsonStringToObject)
  @IsNotEmpty()
  welcomeOccupation: TranslatableText;

  // welcomeDescription
  @IsTranslatableText()
  @Transform(transformJsonStringToObject)
  @IsNotEmpty()
  welcomeDescription: TranslatableText;
}
