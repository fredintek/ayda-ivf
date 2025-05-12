import { Module } from '@nestjs/common';
import { SectionController } from './section.controller';
import { SectionService } from './providers/section.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Section } from './section.entity';
import { Page } from 'src/page/page.entity';

@Module({
  controllers: [SectionController],
  providers: [SectionService],
  imports: [TypeOrmModule.forFeature([Section, Page])],
})
export class SectionModule {}
