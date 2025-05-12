import {
  Body,
  Controller,
  Param,
  ParseIntPipe,
  Post,
  UploadedFiles,
  UseInterceptors,
} from '@nestjs/common';
import { Roles } from 'src/auth/decorators/role.decorator';
import { RoleType } from 'src/auth/enums/role-type.enum';
import { SectionService } from './providers/section.service';
import { CreateSectionArrayDto } from './dtos/createSection.dto';
import {
  AnyFilesInterceptor,
  FilesInterceptor,
} from '@nestjs/platform-express';
import { FileSizeValidationPipe } from 'src/home/dtos/fileSizeValidation.dto';

@Controller('section')
export class SectionController {
  constructor(
    /**
     * Injecting Section Service
     */
    private readonly sectionService: SectionService,
  ) {}

  @Post('page/:pageId')
  @UseInterceptors(AnyFilesInterceptor())
  @Roles(RoleType.Admin)
  createSection(
    @UploadedFiles()
    files: Array<Express.Multer.File>,
    @Param('pageId', ParseIntPipe) pageId: number,
    @Body() createSectionArrayDto: CreateSectionArrayDto,
  ) {
    console.log('files', files);
    console.log('sections', createSectionArrayDto.sections);
    return this.sectionService.createSection(pageId, createSectionArrayDto);
  }
}
