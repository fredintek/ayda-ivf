import { IsNotEmpty, IsString } from 'class-validator';

export class CreateLocationSectionDto {
  @IsString()
  @IsNotEmpty()
  location: string;
}
