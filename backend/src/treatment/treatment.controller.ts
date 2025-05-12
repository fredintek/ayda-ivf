import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
} from '@nestjs/common';
import { Auth } from 'src/auth/decorators/auth-decorator';
import { AuthType } from 'src/auth/enums/auth-type.enum';
import { TreatmentService } from './providers/treatment.service';
import { Roles } from 'src/auth/decorators/role.decorator';
import { RoleType } from 'src/auth/enums/role-type.enum';
import { UpdateTreatmentDto } from './dtos/updateTreatment.dto';

@Controller('treatment')
export class TreatmentController {
  constructor(
    /**
     * Injecting Treatment Service
     */
    private readonly treatmentService: TreatmentService,
  ) {}

  @Get()
  @Auth(AuthType.None)
  getAllTreatment() {
    return this.treatmentService.getAllTreatment();
  }

  @Get(':treatmentId')
  @Auth(AuthType.None)
  getSingleTreatment(@Param('treatmentId', ParseIntPipe) treatmentId: number) {
    return this.treatmentService.getSingleTreatment(treatmentId);
  }

  @Patch(':treatmentId')
  @Roles(RoleType.Editor, RoleType.Admin)
  updateTreatment(
    @Param('treatmentId', ParseIntPipe) treatmentId: number,
    @Body() updateTreatmentDto: UpdateTreatmentDto,
  ) {
    return this.treatmentService.updateTreatment(
      treatmentId,
      updateTreatmentDto,
    );
  }
}
