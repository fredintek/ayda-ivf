import {
  Body,
  Controller,
  Patch,
  Post,
  UploadedFile,
  UploadedFiles,
  UseInterceptors,
} from '@nestjs/common';
import { Roles } from 'src/auth/decorators/role.decorator';
import { RoleType } from 'src/auth/enums/role-type.enum';
import { CreateHeroSectionDto } from './dtos/createHeroSection.dto';
import { HomeService } from './providers/home.service';
import { FileInterceptor, FilesInterceptor } from '@nestjs/platform-express';
import { FileSizeValidationPipe } from './dtos/fileSizeValidation.dto';
import { UpdateHeroSectionDto } from './dtos/updateHeroSection.dto';
import { CreateWelcomeSectionDto } from './dtos/createWelcomeSection.dto';
import { UpdateWelcomeSectionDto } from './dtos/updateWelcomeSection.dto';
import { CreateInfoSectionDto } from './dtos/createInfoSection.dto';
import { UpdateInfoSectionDto } from './dtos/updateInfoSection.dto';
import { CreateLocationSectionDto } from './dtos/createLocationSection.dto';
import { UpdateLocationSectionDto } from './dtos/updateLocationSection.dto';
import { UpdateHomeTreatmentDto } from './dtos/updateHomeTreatment.dto';

@Controller('home')
export class HomeController {
  constructor(
    /**
     * Injecting Home Service
     */
    private readonly homeService: HomeService,
  ) {}

  @Post('hero')
  @UseInterceptors(FilesInterceptor('heroImage'))
  @Roles(RoleType.Admin)
  createHomeDetails(
    @UploadedFiles(new FileSizeValidationPipe())
    heroImage: Array<Express.Multer.File>,
    @Body() createHeroSectionDto: CreateHeroSectionDto,
  ) {
    return this.homeService.createHeroDetails(heroImage, createHeroSectionDto);
  }

  @Patch('hero')
  @UseInterceptors(FilesInterceptor('heroImage'))
  @Roles(RoleType.Admin, RoleType.Editor)
  updateHomeDetails(
    @UploadedFiles(new FileSizeValidationPipe(false))
    heroImage: Array<Express.Multer.File>,
    @Body() updateHeroSectionDto: UpdateHeroSectionDto,
  ) {
    return this.homeService.updateHeroDetails(heroImage, updateHeroSectionDto);
  }

  @Post('welcome')
  @UseInterceptors(FileInterceptor('welcomeImage'))
  @Roles(RoleType.Admin)
  createWelcomeDetails(
    @UploadedFile(new FileSizeValidationPipe())
    welcomeImage: Express.Multer.File,
    @Body() createWelcomeSectionDto: CreateWelcomeSectionDto,
  ) {
    return this.homeService.createWelcomeDetails(
      welcomeImage,
      createWelcomeSectionDto,
    );
  }

  @Patch('welcome')
  @UseInterceptors(FileInterceptor('welcomeImage'))
  @Roles(RoleType.Admin, RoleType.Editor)
  updateWelcomeDetails(
    @UploadedFile(new FileSizeValidationPipe(false))
    welcomeImage: Express.Multer.File,
    @Body() updateWelcomeSectionDto: UpdateWelcomeSectionDto,
  ) {
    return this.homeService.updateWelcomeDetails(
      welcomeImage,
      updateWelcomeSectionDto,
    );
  }

  @Post('info')
  @Roles(RoleType.Admin)
  createInfoDetails(@Body() createInfoSectionDto: CreateInfoSectionDto) {
    return this.homeService.createInfoDetails(createInfoSectionDto);
  }

  @Patch('info')
  @Roles(RoleType.Admin, RoleType.Editor)
  updateInfoDetails(@Body() updateInfoSectionDto: UpdateInfoSectionDto) {
    return this.homeService.updateInfoDetails(updateInfoSectionDto);
  }

  @Patch('home-treatment')
  @Roles(RoleType.Admin, RoleType.Editor)
  updateHomeTreatmentDetails(
    @Body() updateHomeTreatmentDto: UpdateHomeTreatmentDto,
  ) {
    return this.homeService.updateHomeTreatmentDetails(updateHomeTreatmentDto);
  }

  @Post('location')
  @Roles(RoleType.Admin)
  createLocationDetails(
    @Body() createLocationSectionDto: CreateLocationSectionDto,
  ) {
    return this.homeService.createLocationDetails(createLocationSectionDto);
  }

  @Patch('location')
  @Roles(RoleType.Admin, RoleType.Editor)
  updateLocationDetails(
    @Body() updateLocationSectionDto: UpdateLocationSectionDto,
  ) {
    return this.homeService.updateLocationDetails(updateLocationSectionDto);
  }

  @Patch('remove/hero-files')
  @Roles(RoleType.Admin, RoleType.Editor)
  removeFileFromHero(@Body() body: { files: string | string[] }) {
    return this.homeService.removeFileFromHero(body.files);
  }
}
