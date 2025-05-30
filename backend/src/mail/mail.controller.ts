import { Body, Controller, Post } from '@nestjs/common';
import { MailService } from './providers/mail.service';
import { Auth } from 'src/auth/decorators/auth-decorator';
import { AuthType } from 'src/auth/enums/auth-type.enum';
import { ContactUsDto } from './dtos/ContactUsDto.dto';

@Controller('mail')
export class MailController {
  constructor(
    /**
     * Injecting Mail Service
     */
    private readonly mailService: MailService,
  ) {}

  @Post()
  @Auth(AuthType.None)
  contactuS(@Body() contactUsDto: ContactUsDto) {
    return this.mailService.sendContactUs(contactUsDto);
  }
}
