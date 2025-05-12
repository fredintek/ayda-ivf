import { Module } from '@nestjs/common';
import { SectionController } from './section.controller';
import { SectionService } from './providers/section.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Section } from './section.entity';

@Module({
  controllers: [SectionController],
  providers: [SectionService],
  imports: [TypeOrmModule.forFeature([Section])],
})
export class SectionModule {}
