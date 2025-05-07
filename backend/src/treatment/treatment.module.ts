import { Module } from '@nestjs/common';
import { TreatmentService } from './providers/treatment.service';
import { TreatmentController } from './treatment.controller';

@Module({
  providers: [TreatmentService],
  controllers: [TreatmentController]
})
export class TreatmentModule {}
