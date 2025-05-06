import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { ActiveUserInterface } from '../interfaces/active-user.interface';
import { User } from 'src/user/user.entity';

@Injectable()
export class GenerateTokensProvider {
  constructor(
    /**
     * Inject JwtService
     */
    private readonly jwtService: JwtService,

    /**
     * Inject GlobalConfiguration
     */
    private readonly configService: ConfigService,
  ) {}

  // SIGN TOKEN
  public async signToken<T>(userId: number, expiresIn: string, payload?: T) {
    return await this.jwtService.signAsync(
      { id: userId, ...payload },
      {
        expiresIn,
        issuer: this.configService.get('jwt.issuer'),
        audience: this.configService.get('jwt.audience'),
        secret: this.configService.get('jwt.secret'),
      },
    );
  }

  // GENERATE TOKENS
  public async generateTokens(user: User) {
    const accessToken = await this.signToken<Partial<ActiveUserInterface>>(
      user.id,
      this.configService.get('jwt.expiresIn') as string,
      { email: user.email, role: user.role },
    );

    const refreshToken = await this.signToken(
      user.id,
      this.configService.get('jwt.refreshTokenExpiresIn') as string,
      { email: user.email },
    );

    return { accessToken, refreshToken };
  }

  // GENERATE ACCESS TOKEN
  public async generateAccessToken(user: User) {
    const accessToken = await this.signToken<Partial<ActiveUserInterface>>(
      user.id,
      this.configService.get('jwt.expiresIn') as string,
      { email: user.email, role: user.role },
    );

    return { accessToken };
  }
}
