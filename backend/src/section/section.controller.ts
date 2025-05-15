import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  UploadedFiles,
  UseInterceptors,
} from '@nestjs/common';
import { Roles } from 'src/auth/decorators/role.decorator';
import { RoleType } from 'src/auth/enums/role-type.enum';
import { SectionService } from './providers/section.service';
import {
  CreateSectionArrayDto,
  CreateSectionDto,
} from './dtos/createSection.dto';
import {
  AnyFilesInterceptor,
  FilesInterceptor,
} from '@nestjs/platform-express';
import { FileSizeValidationPipe } from 'src/home/dtos/fileSizeValidation.dto';
import { mergeFilesIntoData, mergeFilesIntoObject } from 'src/utils/helpers';
import { UpdateSectionDto } from './dtos/updateSection.dto';
import { Auth } from 'src/auth/decorators/auth-decorator';
import { AuthType } from 'src/auth/enums/auth-type.enum';

@Controller('section')
export class SectionController {
  constructor(
    /**
     * Injecting Section Service
     */
    private readonly sectionService: SectionService,
  ) {}

  @Get(':sectionId')
  @Auth(AuthType.None)
  getSectionById(@Param('sectionId', ParseIntPipe) sectionId: number) {
    return this.sectionService.getSectionById(sectionId);
  }

  @Patch('files/:sectionId')
  @Roles(RoleType.Admin, RoleType.Editor)
  removeFileFromSection(
    @Param('sectionId', ParseIntPipe) sectionId: number,
    @Body() body: { files: string | string[] },
  ) {
    return this.sectionService.removeFileFromSection(sectionId, body.files);
  }

  @Post('page/:pageId')
  @UseInterceptors(AnyFilesInterceptor())
  @Roles(RoleType.Admin)
  createSection(
    @UploadedFiles(new FileSizeValidationPipe())
    files: Array<Express.Multer.File>,
    @Param('pageId', ParseIntPipe) pageId: number,
    @Body() createSectionArrayDto: CreateSectionArrayDto,
  ) {
    const sections = createSectionArrayDto.sections;

    // If no files are uploaded, just pass the original DTO
    if (!files || files.length === 0) {
      return this.sectionService.createSection(pageId, sections);
    }

    const mergedSections = mergeFilesIntoData<CreateSectionDto>(
      files,
      sections,
      'sections',
      'image',
    );
    return this.sectionService.createSection(pageId, mergedSections);
  }

  @Patch(':sectionId')
  @UseInterceptors(FilesInterceptor('images'))
  @Roles(RoleType.Admin, RoleType.Editor)
  updateSection(
    @UploadedFiles(new FileSizeValidationPipe(false))
    images: Array<Express.Multer.File>,
    @Param('sectionId', ParseIntPipe) sectionId: number,
    @Body() updateSectionDto: UpdateSectionDto,
  ) {
    // If no images are uploaded, just pass the original DTO
    if (!images || images.length === 0) {
      return this.sectionService.updateSection(sectionId, updateSectionDto);
    }

    const mergedSections = mergeFilesIntoObject<UpdateSectionDto>(
      images,
      updateSectionDto,
    );
    return this.sectionService.updateSection(sectionId, mergedSections);
  }

  @Delete(':sectionId')
  @Roles(RoleType.Admin)
  deleteSection(@Param('sectionId', ParseIntPipe) sectionId: number) {
    return this.sectionService.deleteSection(sectionId);
  }
}
