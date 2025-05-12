import {
  Body,
  Controller,
  Post,
  UploadedFiles,
  UseInterceptors,
} from '@nestjs/common';
import { Roles } from 'src/auth/decorators/role.decorator';
import { RoleType } from 'src/auth/enums/role-type.enum';
import { SectionService } from './providers/section.service';
import { CreateSectionArrayDto } from './dtos/createSection.dto';
import { FilesInterceptor } from '@nestjs/platform-express';
import { FileSizeValidationPipe } from 'src/home/dtos/fileSizeValidation.dto';

@Controller('section')
export class SectionController {
  constructor(
    /**
     * Injecting Section Service
     */
    private readonly sectionService: SectionService,
  ) {}

  @Post()
  @UseInterceptors(FilesInterceptor('image'))
  @Roles(RoleType.Admin)
  createSection(
    @UploadedFiles(new FileSizeValidationPipe(false))
    image: Express.Multer.File,
    @Body() createSectionArrayDto: CreateSectionArrayDto,
  ) {
    return this.sectionService.createSection(image, createSectionArrayDto);
  }
}
