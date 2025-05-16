import {
  BadRequestException,
  HttpException,
  Injectable,
  NotFoundException,
  RequestTimeoutException,
} from '@nestjs/common';
import { CreateHeroSectionDto } from '../dtos/createHeroSection.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Home } from '../home.entity';
import { DataSource, Repository } from 'typeorm';
import {
  deleteFileFromSystem,
  mergeTranslatableText,
  normalizeTranslatableText,
  uploadFileToSystem,
} from 'src/utils/helpers';
import { Page, PageTypeEnum } from 'src/page/page.entity';
import { UpdateHeroSectionDto } from '../dtos/updateHeroSection.dto';
import { CreateWelcomeSectionDto } from '../dtos/createWelcomeSection.dto';
import { UpdateWelcomeSectionDto } from '../dtos/updateWelcomeSection.dto';
import { CreateInfoSectionDto } from '../dtos/createInfoSection.dto';
import { UpdateInfoSectionDto } from '../dtos/updateInfoSection.dto';
import { CreateLocationSectionDto } from '../dtos/createLocationSection.dto';
import { UpdateLocationSectionDto } from '../dtos/updateLocationSection.dto';
import { UpdateHomeTreatmentDto } from '../dtos/updateHomeTreatment.dto';

@Injectable()
export class HomeService {
  constructor(
    /**
     * Injecting Home Repo
     */
    @InjectRepository(Home)
    private readonly homeRepo: Repository<Home>,

    /**
     * Injecting Page Repo
     */
    @InjectRepository(Page)
    private readonly pageRepo: Repository<Page>,

    /**
     * Injecting datasource
     */
    private readonly dataSource: DataSource,
  ) {}

  // create hero details
  public async createHeroDetails(
    heroImage: Array<Express.Multer.File>,
    createHeroSectionDto: CreateHeroSectionDto,
  ) {
    const queryRunner = this.dataSource.createQueryRunner();

    try {
      await queryRunner.connect();
      await queryRunner.startTransaction();
      // first get the only page with the type home
      const homePage = await queryRunner.manager.findOne(Page, {
        where: {
          type: PageTypeEnum.HOME,
        },
        relations: ['home'],
      });

      if (!homePage) {
        throw new BadRequestException('Home page does not exist');
      }
      const filenames = heroImage?.length
        ? await uploadFileToSystem(heroImage)
        : undefined;

      if (!homePage.home) {
        const newHome = queryRunner.manager.create(Home, {
          title: normalizeTranslatableText(createHeroSectionDto.title),
          shortText: normalizeTranslatableText(createHeroSectionDto.shortText),
          weekdayHours: normalizeTranslatableText(
            createHeroSectionDto.weekdayHours,
          ),
          weekendHours: normalizeTranslatableText(
            createHeroSectionDto.weekendHours,
          ),
          hero: filenames,
        });

        const savedHome = await queryRunner.manager.save(Home, newHome);
        homePage.home = savedHome;
      } else {
        homePage.home.title = normalizeTranslatableText(
          createHeroSectionDto.title,
        );
        homePage.home.shortText = normalizeTranslatableText(
          createHeroSectionDto.shortText,
        );
        homePage.home.weekdayHours = normalizeTranslatableText(
          createHeroSectionDto.weekdayHours,
        );
        homePage.home.weekendHours = normalizeTranslatableText(
          createHeroSectionDto.weekendHours,
        );
        if (filenames && filenames.length) {
          homePage.home.hero = filenames;
        }
      }

      await queryRunner.manager.save(homePage);
      await queryRunner.commitTransaction();

      return {
        message: 'Hero section created successfully',
      };
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw new HttpException(error.message, error.status || 500);
    } finally {
      try {
        // release connection
        await queryRunner.release();
      } catch (error) {
        throw new RequestTimeoutException(
          'Could not release connection transaction',
          { description: String(error) },
        );
      }
    }
  }

  // update hero details
  public async updateHeroDetails(
    heroImage: Array<Express.Multer.File>,
    updateHeroSectionDto: UpdateHeroSectionDto,
  ) {
    const queryRunner = this.dataSource.createQueryRunner();

    try {
      await queryRunner.connect();
      await queryRunner.startTransaction();
      // first get the only page with the type home
      const homePage = await queryRunner.manager.findOne(Page, {
        where: {
          type: PageTypeEnum.HOME,
        },
        relations: ['home'],
      });

      if (!homePage) {
        throw new BadRequestException('Home page does not exist');
      }
      const filenames = heroImage?.length
        ? await uploadFileToSystem(heroImage)
        : undefined;

      // Normalize the translatable fields
      const { title, shortText, weekdayHours, weekendHours } =
        updateHeroSectionDto;

      // Apply updates to the home entity
      homePage.home.title = mergeTranslatableText(homePage.home.title, title);
      homePage.home.shortText = mergeTranslatableText(
        homePage.home.shortText,
        shortText,
      );
      homePage.home.weekdayHours = mergeTranslatableText(
        homePage.home.weekdayHours,
        weekdayHours,
      );
      homePage.home.weekendHours = mergeTranslatableText(
        homePage.home.weekendHours,
        weekendHours,
      );

      if (filenames && filenames.length > 0) {
        homePage.home.hero = [...(homePage.home.hero || []), ...filenames];
      }

      await queryRunner.manager.save(homePage);
      await queryRunner.commitTransaction();

      return {
        message: 'Hero section updated successfully',
      };
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw new HttpException(error.message, error.status || 500);
    } finally {
      try {
        // release connection
        await queryRunner.release();
      } catch (error) {
        throw new RequestTimeoutException(
          'Could not release connection transaction',
          { description: String(error) },
        );
      }
    }
  }

  // create welcome details
  public async createWelcomeDetails(
    welcomeImage: Express.Multer.File,
    createWelcomeSectionDto: CreateWelcomeSectionDto,
  ) {
    const queryRunner = this.dataSource.createQueryRunner();

    try {
      await queryRunner.connect();
      await queryRunner.startTransaction();
      // first get the only page with the type home
      const homePage = await queryRunner.manager.findOne(Page, {
        where: {
          type: PageTypeEnum.HOME,
        },
        relations: ['home'],
      });

      if (!homePage) {
        throw new BadRequestException('Home page does not exist');
      }
      const filenames = welcomeImage
        ? await uploadFileToSystem(welcomeImage)
        : undefined;

      if (!homePage.home) {
        const newHome = queryRunner.manager.create(Home, {
          welcomeFullName: createWelcomeSectionDto.welcomeFullName,

          welcomeOccupation: normalizeTranslatableText(
            createWelcomeSectionDto.welcomeOccupation,
          ),
          welcomeDescription: normalizeTranslatableText(
            createWelcomeSectionDto.welcomeDescription,
          ),
          welcomeImages: filenames,
        });

        const savedHome = await queryRunner.manager.save(Home, newHome);
        homePage.home = savedHome;
      } else {
        homePage.home.welcomeFullName = createWelcomeSectionDto.welcomeFullName;
        homePage.home.welcomeOccupation = normalizeTranslatableText(
          createWelcomeSectionDto.welcomeOccupation,
        );
        homePage.home.welcomeDescription = normalizeTranslatableText(
          createWelcomeSectionDto.welcomeDescription,
        );
        if (filenames && filenames.length) {
          homePage.home.welcomeImages = filenames;
        }
      }

      await queryRunner.manager.save(homePage);
      await queryRunner.commitTransaction();

      return {
        message: 'Welcome section created successfully',
      };
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw new HttpException(error.message, error.status || 500);
    } finally {
      try {
        // release connection
        await queryRunner.release();
      } catch (error) {
        throw new RequestTimeoutException(
          'Could not release connection transaction',
          { description: String(error) },
        );
      }
    }
  }

  // update welcome details
  public async updateWelcomeDetails(
    welcomeImage: Express.Multer.File,
    updateWelcomeSectionDto: UpdateWelcomeSectionDto,
  ) {
    const queryRunner = this.dataSource.createQueryRunner();

    try {
      await queryRunner.connect();
      await queryRunner.startTransaction();
      // first get the only page with the type home
      const homePage = await queryRunner.manager.findOne(Page, {
        where: {
          type: PageTypeEnum.HOME,
        },
        relations: ['home'],
      });

      if (!homePage) {
        throw new BadRequestException('Home page does not exist');
      }
      const filenames = welcomeImage
        ? await uploadFileToSystem(welcomeImage)
        : undefined;

      // Normalize the translatable fields
      const { welcomeFullName, welcomeDescription, welcomeOccupation } =
        updateWelcomeSectionDto;

      // Apply updates to the home entity
      homePage.home.welcomeDescription = mergeTranslatableText(
        homePage.home.welcomeDescription,
        welcomeDescription,
      );
      homePage.home.welcomeOccupation = mergeTranslatableText(
        homePage.home.welcomeOccupation,
        welcomeOccupation,
      );
      homePage.home.welcomeFullName =
        welcomeFullName ?? homePage.home.welcomeFullName;

      if (filenames && filenames.length > 0) {
        homePage.home.welcomeImages = filenames;
      }

      await queryRunner.manager.save(homePage);
      await queryRunner.commitTransaction();

      return {
        message: 'Welcome section updated successfully',
      };
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw new HttpException(error.message, error.status || 500);
    } finally {
      try {
        // release connection
        await queryRunner.release();
      } catch (error) {
        throw new RequestTimeoutException(
          'Could not release connection transaction',
          { description: String(error) },
        );
      }
    }
  }

  // create info details
  public async createInfoDetails(createInfoSectionDto: CreateInfoSectionDto) {
    const queryRunner = this.dataSource.createQueryRunner();

    try {
      await queryRunner.connect();
      await queryRunner.startTransaction();
      // first get the only page with the type home
      const homePage = await queryRunner.manager.findOne(Page, {
        where: {
          type: PageTypeEnum.HOME,
        },
        relations: ['home'],
      });

      if (!homePage) {
        throw new BadRequestException('Home page does not exist');
      }

      if (!homePage.home) {
        const newHome = queryRunner.manager.create(Home, {
          address: normalizeTranslatableText(createInfoSectionDto.address),
          phone: createInfoSectionDto.phone,
          email: createInfoSectionDto.email,
          facebook: createInfoSectionDto.facebook,
          instagram: createInfoSectionDto.instagram,
          youtube: createInfoSectionDto.youtube,
        });

        const savedHome = await queryRunner.manager.save(Home, newHome);
        homePage.home = savedHome;
      } else {
        (homePage.home.address = normalizeTranslatableText(
          createInfoSectionDto.address,
        )),
          (homePage.home.phone = createInfoSectionDto.phone);
        homePage.home.email = createInfoSectionDto.email;
        homePage.home.facebook = createInfoSectionDto.facebook;
        homePage.home.instagram = createInfoSectionDto.instagram;
        homePage.home.youtube = createInfoSectionDto.youtube;
      }

      await queryRunner.manager.save(homePage);
      await queryRunner.commitTransaction();

      return {
        message: 'Info section created successfully',
      };
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw new HttpException(error.message, error.status || 500);
    } finally {
      try {
        // release connection
        await queryRunner.release();
      } catch (error) {
        throw new RequestTimeoutException(
          'Could not release connection transaction',
          { description: String(error) },
        );
      }
    }
  }

  // update info details
  public async updateInfoDetails(updateInfoSectionDto: UpdateInfoSectionDto) {
    const queryRunner = this.dataSource.createQueryRunner();

    try {
      await queryRunner.connect();
      await queryRunner.startTransaction();
      // first get the only page with the type home
      const homePage = await queryRunner.manager.findOne(Page, {
        where: {
          type: PageTypeEnum.HOME,
        },
        relations: ['home'],
      });

      if (!homePage) {
        throw new BadRequestException('Home page does not exist');
      }

      // Normalize the translatable fields
      const { address, email, phone, facebook, instagram, youtube } =
        updateInfoSectionDto;

      // Apply updates to the home entity
      homePage.home.address = mergeTranslatableText(
        homePage.home.address,
        address,
      );
      homePage.home.email = email ?? homePage.home.email;
      homePage.home.phone = phone ?? homePage.home.phone;
      homePage.home.facebook = facebook ?? homePage.home.facebook;
      homePage.home.instagram = instagram ?? homePage.home.instagram;
      homePage.home.youtube = youtube ?? homePage.home.youtube;

      await queryRunner.manager.save(homePage);
      await queryRunner.commitTransaction();

      return {
        message: 'Info section updated successfully',
      };
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw new HttpException(error.message, error.status || 500);
    } finally {
      try {
        // release connection
        await queryRunner.release();
      } catch (error) {
        throw new RequestTimeoutException(
          'Could not release connection transaction',
          { description: String(error) },
        );
      }
    }
  }

  // update home treatment details
  public async updateHomeTreatmentDetails(
    updateHomeTreatmentDto: UpdateHomeTreatmentDto,
  ) {
    const queryRunner = this.dataSource.createQueryRunner();

    try {
      await queryRunner.connect();
      await queryRunner.startTransaction();
      // first get the only page with the type home
      const homePage = await queryRunner.manager.findOne(Page, {
        where: {
          type: PageTypeEnum.HOME,
        },
        relations: ['home'],
      });

      if (!homePage) {
        throw new BadRequestException('Home page does not exist');
      }

      // Normalize the translatable fields
      const { treatmentDescription, treatmentSubTitle, treatmentTitle } =
        updateHomeTreatmentDto;

      // Apply updates to the home entity
      homePage.home.treatmentTitle = mergeTranslatableText(
        homePage.home.treatmentTitle,
        treatmentTitle,
      );
      homePage.home.treatmentSubTitle = mergeTranslatableText(
        homePage.home.treatmentSubTitle,
        treatmentSubTitle,
      );
      homePage.home.treatmentDescription = mergeTranslatableText(
        homePage.home.treatmentDescription,
        treatmentDescription,
      );

      await queryRunner.manager.save(homePage);
      await queryRunner.commitTransaction();

      return {
        message: 'Info section updated successfully',
      };
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw new HttpException(error.message, error.status || 500);
    } finally {
      try {
        // release connection
        await queryRunner.release();
      } catch (error) {
        throw new RequestTimeoutException(
          'Could not release connection transaction',
          { description: String(error) },
        );
      }
    }
  }

  // create location detail
  public async createLocationDetails(
    createLocationSectionDto: CreateLocationSectionDto,
  ) {
    const queryRunner = this.dataSource.createQueryRunner();

    try {
      await queryRunner.connect();
      await queryRunner.startTransaction();
      // first get the only page with the type home
      const homePage = await queryRunner.manager.findOne(Page, {
        where: {
          type: PageTypeEnum.HOME,
        },
        relations: ['home'],
      });

      if (!homePage) {
        throw new BadRequestException('Home page does not exist');
      }

      if (!homePage.home) {
        const newHome = queryRunner.manager.create(Home, {
          location: createLocationSectionDto.location,
        });

        const savedHome = await queryRunner.manager.save(Home, newHome);
        homePage.home = savedHome;
      } else {
        homePage.home.location = createLocationSectionDto.location;
      }

      await queryRunner.manager.save(homePage);
      await queryRunner.commitTransaction();

      return {
        message: 'Location section created successfully',
      };
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw new HttpException(error.message, error.status || 500);
    } finally {
      try {
        // release connection
        await queryRunner.release();
      } catch (error) {
        throw new RequestTimeoutException(
          'Could not release connection transaction',
          { description: String(error) },
        );
      }
    }
  }

  // update location detail
  public async updateLocationDetails(
    updateLocationSectionDto: UpdateLocationSectionDto,
  ) {
    const queryRunner = this.dataSource.createQueryRunner();

    try {
      await queryRunner.connect();
      await queryRunner.startTransaction();
      // first get the only page with the type home
      const homePage = await queryRunner.manager.findOne(Page, {
        where: {
          type: PageTypeEnum.HOME,
        },
        relations: ['home'],
      });

      if (!homePage) {
        throw new BadRequestException('Home page does not exist');
      }

      // Normalize the translatable fields
      const { location } = updateLocationSectionDto;

      // Apply updates to the home entity
      homePage.home.location = location ?? homePage.home.location;

      await queryRunner.manager.save(homePage);
      await queryRunner.commitTransaction();

      return {
        message: 'Location section updated successfully',
      };
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw new HttpException(error.message, error.status || 500);
    } finally {
      try {
        // release connection
        await queryRunner.release();
      } catch (error) {
        throw new RequestTimeoutException(
          'Could not release connection transaction',
          { description: String(error) },
        );
      }
    }
  }

  public async removeFileFromHero(file: string | string[]) {
    const target = await this.pageRepo.findOne({
      where: {
        type: PageTypeEnum.HOME,
      },
      relations: ['home'],
    });
    if (!target) throw new NotFoundException('Target section not found');

    const targetFiles = Array.isArray(file) ? file : [file];
    const originalFiles = target.home.hero ?? [];

    // Remove the files from the image array
    const updatedFiles = originalFiles.filter(
      (img: string) => !targetFiles.includes(img),
    );

    // Update the DB
    target.home.hero = updatedFiles;
    await this.pageRepo.save(target);

    // Delete files from the storage system
    await deleteFileFromSystem(targetFiles);

    return {
      message: 'Hero files deleted successfully',
    };
  }
}
