import { registerAs } from '@nestjs/config';

export default registerAs('appConfig', () => ({
  environment: process.env.NODE_ENV || 'production',
  appPort: process.env.APP_PORT || 5262,
  cors_origin: process.env.FRONTEND_ORIGIN,
  backendDomain: process.env.BACKEND_DOMAIN,
}));
