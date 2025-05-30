import { IsNotEmpty } from 'class-validator';

export class ContactUsDto {
  @IsNotEmpty()
  email: string;

  @IsNotEmpty()
  name: string;

  @IsNotEmpty()
  subject: string;

  @IsNotEmpty()
  message: string;
}
