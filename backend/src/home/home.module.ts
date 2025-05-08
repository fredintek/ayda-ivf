import { Module } from '@nestjs/common';
import { HomeController } from './home.controller';
import { HomeService } from './providers/home.service';

@Module({
  controllers: [HomeController],
  providers: [HomeService]
})
export class HomeModule {}
