import { Body, Controller, Get, Patch, Post, Req, Res } from '@nestjs/common';
import { AuthService } from './providers/auth.service';
import { AuthType } from './enums/auth-type.enum';
import { Auth } from './decorators/auth-decorator';
import { LoginDto } from './dtos/login.dto';
import { Request, Response } from 'express';
import { ForgotPasswordDto } from './dtos/forgot-password.dto';
import { ResetPasswordDto } from './dtos/reset-password.dto';

@Controller('auth')
export class AuthController {
  constructor(
    /**
     * Injecting User Service
     */
    private readonly authService: AuthService,
  ) {}

  //   login
  @Post('login')
  @Auth(AuthType.None)
  public async signIn(@Body() loginDto: LoginDto, @Res() res: Response) {
    return await this.authService.login(loginDto, res);
  }

  //   forgot password
  @Patch('forgot-password')
  @Auth(AuthType.None)
  public forgotPassword(@Body() forgotPasswordDto: ForgotPasswordDto) {
    return this.authService.forgotPassword(forgotPasswordDto);
  }

  //   reset password
  @Patch('reset-password')
  @Auth(AuthType.None)
  public resetPassword(@Body() resetPasswordDto: ResetPasswordDto) {
    return this.authService.resetPassword(resetPasswordDto);
  }

  //   logout
  @Post('logout')
  @Auth(AuthType.None)
  public logout(@Res() res: Response) {
    return this.authService.logout(res);
  }

  //   refresh token
  @Get('refresh-token')
  @Auth(AuthType.None)
  public refreshToken(@Req() req: Request, @Res() res: Response) {
    return this.authService.refreshToken(req, res);
  }

  //   verify refresh token
  @Post('verify-refresh-token')
  @Auth(AuthType.None)
  public verifyRefreshToken(@Body() data: { refreshToken: string }) {
    return this.authService.verifyRefreshToken(data);
  }
}
