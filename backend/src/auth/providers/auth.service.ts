import {
  BadRequestException,
  forwardRef,
  Inject,
  Injectable,
  RequestTimeoutException,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/user/user.entity';
import { MoreThanOrEqual, Repository } from 'typeorm';
import { GenerateTokensProvider } from './generate-tokens.provider';
import { HashingProvider } from './hashing.provider';
import { UserService } from 'src/user/providers/user.service';
import { LoginDto } from '../dtos/login.dto';
import { Request, Response } from 'express';
import { ForgotPasswordDto } from '../dtos/forgot-password.dto';
import * as crypto from 'crypto';
import { MailService } from 'src/mail/providers/mail.service';
import { ResetPasswordDto } from '../dtos/reset-password.dto';
import { instanceToPlain } from 'class-transformer';

@Injectable()
export class AuthService {
  constructor(
    /**
     * Inject Hashing Provider
     */
    private readonly hashingProvider: HashingProvider,

    /**
     * Inject GlobalConfiguration
     */
    private readonly generateTokensProvider: GenerateTokensProvider,

    /**
     * Injecting Global Configuration
     */
    private readonly configService: ConfigService,

    /**
     * Injecting JWT Service
     */
    private readonly jwtService: JwtService,

    /**
     * Injecting User Repository
     */
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,

    /**
     * Injecting Mail Service
     */
    private readonly mailService: MailService,
  ) {}

  public async login(loginDto: LoginDto, res: Response) {
    // Find the user with email
    const user = await this.userRepository.findOne({
      where: {
        email: loginDto.email,
      },
    });

    if (!user) {
      throw new BadRequestException('Invalid email');
    }

    if (!user.password) {
      throw new BadRequestException('Password not set, use forgot password');
    }

    // Compare password to the database hash
    let isEqual: boolean = false;

    try {
      isEqual = await this.hashingProvider.comparePassword(
        loginDto.password,
        user.password as string,
      );
    } catch (error) {
      throw new RequestTimeoutException(error, {
        description: 'Could not compare password',
      });
    }

    if (!isEqual) {
      throw new BadRequestException('Invalid password');
    }

    const { accessToken, refreshToken } =
      await this.generateTokensProvider.generateTokens(user);

    // Set refresh token in HttpOnly cookie
    res.cookie('refreshToken', refreshToken, {
      httpOnly:
        this.configService.get('appConfig.environment') === 'production',
      secure: this.configService.get('appConfig.environment') === 'production',
      sameSite:
        this.configService.get('appConfig.environment') === 'production'
          ? 'none'
          : 'lax',
      path: '/',
      //   domain: this.configService.get('appConfig.backendDomain'),
      maxAge:
        Number(this.configService.get('jwt.refreshTokenMaxAge')) *
        24 *
        60 *
        60 *
        1000,
    });

    // Send access token in response
    return res.status(200).json({
      message: 'Signed in successfully',
      accessToken,
      user: instanceToPlain(user),
    });
  }

  public async logout(res: Response) {
    // Clear refresh token cookie
    res.cookie('refreshToken', '', {
      httpOnly:
        this.configService.get('appConfig.environment') === 'production',
      secure: this.configService.get('appConfig.environment') === 'production',
      sameSite:
        this.configService.get('appConfig.environment') === 'production'
          ? 'none'
          : 'lax',
      path: '/',
      expires: new Date(0),
    });

    return res.status(200).json({
      message: 'Logged out successfully',
    });
  }

  public async refreshToken(req: Request, res: Response) {
    // Get refresh token from cookie
    const refreshToken = req.cookies['refreshToken'];

    if (!refreshToken) {
      return res.status(403).json({ message: 'Login expired' });
    }

    const secret = this.configService.get('jwt.secret');
    const payload = await this.jwtService.verifyAsync(refreshToken, { secret });

    if (!payload?.id) {
      return res.status(403).json({ message: 'Login expired' });
    }

    const user = await this.userRepository.findOne({
      where: { id: payload.id },
    });

    if (!user) {
      return res.status(403).json({ message: 'User not found, Login expired' });
    }

    const { accessToken } =
      await this.generateTokensProvider.generateAccessToken(user);

    return res.status(200).json({
      message: 'Refreshed successfully',
      accessToken,
    });
  }

  public async verifyRefreshToken(data: { refreshToken: string }) {
    try {
      const decoded = this.jwtService.verify(data.refreshToken, {
        secret: this.configService.get('jwt.secret'),
      });

      if (!decoded) {
        throw new UnauthorizedException('invalid refresh token');
      }

      return {
        isValid: true,
      };
    } catch (error) {
      return {
        isValid: false,
      };
    }
  }

  public async forgotPassword(forgotPasswordDto: ForgotPasswordDto) {
    const user = await this.userRepository.findOne({
      where: {
        email: forgotPasswordDto.email,
      },
    });

    if (!user) {
      throw new BadRequestException('User not found');
    }

    // Generate a secure random token
    const resetToken = crypto.randomBytes(3).toString('hex');
    const hashedResetToken = crypto
      .createHash('sha256')
      .update(resetToken)
      .digest('hex');
    const resetTokenExpiration = new Date();
    resetTokenExpiration.setHours(resetTokenExpiration.getHours() + 1); // Token expires in 1 hour

    user.passwordResetToken = hashedResetToken;
    user.passwordResetTokenExpiration = resetTokenExpiration;

    await this.userRepository.save(user);

    // Send email with password reset instructions
    await this.mailService.sendResetPasswordToken(user, resetToken);
    return {
      message: 'Email sent with password reset instructions',
    };
  }

  public async resetPassword(resetPasswordDto: ResetPasswordDto) {
    const hashedToken = crypto
      .createHash('sha256')
      .update(resetPasswordDto.token)
      .digest('hex');

    const user = await this.userRepository.findOne({
      where: {
        email: resetPasswordDto.email,
        passwordResetToken: hashedToken,
        passwordResetTokenExpiration: MoreThanOrEqual(new Date()),
      },
    });

    if (
      !user ||
      !user.passwordResetToken ||
      (user.passwordResetTokenExpiration &&
        new Date(user.passwordResetTokenExpiration) < new Date(Date.now()))
    ) {
      throw new BadRequestException(
        'Invalid token or token has expired or wrong email address',
      );
    }

    const hashedPassword = await this.hashingProvider.hashPassword(
      resetPasswordDto.password,
    );
    user.password = hashedPassword;
    user.passwordResetToken = null;
    user.passwordResetTokenExpiration = null;

    await this.userRepository.save(user);

    return {
      message: 'Password reset successfully',
    };
  }
}
