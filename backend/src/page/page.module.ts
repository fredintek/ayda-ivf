import { Module } from '@nestjs/common';
import { PageController } from './page.controller';
import { PageService } from './providers/page.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Section } from 'src/section/section.entity';
import { Treatment } from 'src/treatment/treatment.entity';
import { Page } from './page.entity';
import { Home } from 'src/home/home.entity';

@Module({
  controllers: [PageController],
  providers: [PageService],
  imports: [TypeOrmModule.forFeature([Section, Treatment, Page, Home])],
})
export class PageModule {}
