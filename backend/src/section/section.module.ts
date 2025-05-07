import { Module } from '@nestjs/common';
import { SectionController } from './section.controller';
import { SectionService } from './providers/section.service';

@Module({
  controllers: [SectionController],
  providers: [SectionService]
})
export class SectionModule {}
