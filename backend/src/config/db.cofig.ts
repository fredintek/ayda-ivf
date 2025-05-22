import { registerAs } from '@nestjs/config';

export default registerAs('dbConfig', () => ({
  port: process.env.DATABASE_PORT,
  host: process.env.DATABASE_HOST,
  name: process.env.MYSQL_DATABASE,
  username: process.env.DATABASE_USERNAME,
  password: process.env.MYSQL_ROOT_PASSWORD,
  autoSync: process.env.DATABASE_SYNC,
  autoLoadEntities: process.env.DATABASE_AUTOLOAD_ENTITIES,
}));
