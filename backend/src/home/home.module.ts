import { Module } from '@nestjs/common';
import { HomeController } from './home.controller';
import { HomeService } from './providers/home.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Home } from './home.entity';
import { Page } from 'src/page/page.entity';

@Module({
  controllers: [HomeController],
  providers: [HomeService],
  imports: [TypeOrmModule.forFeature([Home, Page])],
})
export class HomeModule {}
