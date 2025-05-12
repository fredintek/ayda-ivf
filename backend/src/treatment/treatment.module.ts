import { Module } from '@nestjs/common';
import { TreatmentService } from './providers/treatment.service';
import { TreatmentController } from './treatment.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Treatment } from './treatment.entity';

@Module({
  providers: [TreatmentService],
  controllers: [TreatmentController],
  imports: [TypeOrmModule.forFeature([Treatment])],
})
export class TreatmentModule {}
