import {
  BadRequestException,
  HttpException,
  Injectable,
  NotFoundException,
  RequestTimeoutException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Page, PageTypeEnum } from '../page.entity';
import { DataSource, IsNull, Not, Repository } from 'typeorm';
import { Section } from 'src/section/section.entity';
import { Treatment } from 'src/treatment/treatment.entity';
import { CreatePageDto } from '../dtos/createPage.dto';
import {
  mergeTranslatableText,
  normalizeTranslatableText,
} from 'src/utils/helpers';
import { UpdatePageDto } from '../dtos/updatePage.dto';

@Injectable()
export class PageService {
  constructor(
    /**
     * Injecting Page Repository
     */
    @InjectRepository(Page)
    private readonly pageRepo: Repository<Page>,

    /**
     * Injecting Section Repository
     */
    @InjectRepository(Section)
    private readonly sectionRepo: Repository<Section>,

    /**
     * Injecting Treatment Repository
     */
    @InjectRepository(Treatment)
    private readonly treatmentRepo: Repository<Treatment>,

    /**
     * Injecting datasource
     */
    private readonly datasource: DataSource,
  ) {}

  public async createPage(createPageDto: CreatePageDto) {
    const queryRunner = this.datasource.createQueryRunner();

    try {
      await queryRunner.connect();
      await queryRunner.startTransaction();

      // check if type is treatment and treatment data does not exists then stop process
      if (
        createPageDto.type === PageTypeEnum.TREATMENT &&
        !createPageDto.treatment
      ) {
        throw new BadRequestException(
          'Treatment data is required for treatment pages.',
        );
      }

      // firstly create base page
      const page = queryRunner.manager.create(Page, {
        title: normalizeTranslatableText(createPageDto.title),
        type: createPageDto.type,
      });

      // check if parent page was provided
      if (createPageDto.parentPageId) {
        const parent = await queryRunner.manager.findOne(Page, {
          where: { id: createPageDto.parentPageId },
        });
        if (!parent) throw new NotFoundException('Parent page not found');

        // FAQ page cannot have subpages
        if (parent.type === PageTypeEnum.FAQ)
          throw new BadRequestException(
            'Provided parent page cannot have subpages',
          );
        page.parentPage = parent;
      }

      // now saving base page
      const savedPage = await queryRunner.manager.save(page);

      // secondly if it's treatment page create the treatment
      if (
        createPageDto.type === PageTypeEnum.TREATMENT &&
        createPageDto.treatment
      ) {
        const treatment = queryRunner.manager.create(Treatment, {
          priceType: normalizeTranslatableText(
            createPageDto.treatment.priceType,
          ),
          price: createPageDto.treatment.price,
          isPublish: createPageDto.treatment.isPublish,
          page: savedPage,
        });

        await queryRunner.manager.save(treatment);
      }
      await queryRunner.commitTransaction();
      return savedPage;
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

  public async updatePage(pageId: number, updatePageDto: UpdatePageDto) {
    const targetPage = await this.pageRepo.findOne({
      where: {
        id: pageId,
      },
      relations: ['treatment', 'sections', 'parentPage', 'subPages'],
    });

    if (!targetPage) {
      throw new NotFoundException('page does not exists');
    }

    targetPage.title =
      mergeTranslatableText(targetPage.title, updatePageDto.title) ??
      targetPage.title;

    // check if treatment page the update the treatment
    if (
      updatePageDto.type === PageTypeEnum.TREATMENT &&
      updatePageDto.treatment
    ) {
      targetPage.treatment.priceType =
        mergeTranslatableText(
          targetPage.treatment.priceType,
          updatePageDto.treatment.priceType,
        ) ?? targetPage.treatment.priceType;
      targetPage.treatment.price =
        updatePageDto.treatment.price ?? targetPage.treatment.price;
      targetPage.treatment.isPublish =
        updatePageDto.treatment.isPublish ?? targetPage.treatment.isPublish;
    }

    const savedPage = await this.pageRepo.save(targetPage);

    return savedPage;
  }

  // get all pages
  public async getAllPages() {
    const pages = await this.pageRepo.find({
      relations: ['subPages', 'sections', 'home', 'treatment', 'parentPage'],
      order: { id: 'ASC' },
    });

    return {
      message: 'Fetched all pages successfully.',
      totalCount: pages.length,
      data: pages,
    };
  }

  // get all base pages
  public async getAllBasePages() {
    const pages = await this.pageRepo.find({
      where: { parentPage: IsNull() },
      relations: ['subPages', 'sections', 'home', 'treatment'],
      order: { id: 'ASC' },
    });

    return {
      message: 'Fetched all base pages successfully.',
      totalCount: pages.length,
      data: pages,
    };
  }

  // get all sub pages
  public async getAllSubPages() {
    const pages = await this.pageRepo.find({
      where: { parentPage: Not(IsNull()) },
      relations: ['parentPage', 'sections', 'treatment'],
      order: { id: 'ASC' },
    });

    return {
      message: 'Fetched all sub pages successfully.',
      totalCount: pages.length,
      data: pages,
    };
  }

  // get single page
  public async getSinglePage(pageId: number) {
    const targetPage = this.pageRepo.findOne({
      where: {
        id: pageId,
      },
      relations: ['treatment', 'sections', 'parentPage', 'subPages'],
    });

    if (!targetPage) {
      throw new NotFoundException('page does not exists');
    }

    return targetPage;
  }

  // get single page
  public async getPageBySlug(slug: string) {
    const targetPage = this.pageRepo.findOne({
      where: {
        slug,
      },
      relations: ['treatment', 'sections', 'parentPage', 'subPages'],
    });

    if (!targetPage) {
      throw new NotFoundException('page does not exists');
    }

    return targetPage;
  }

  // get single page
  public async getPageByType(type: PageTypeEnum) {
    const targetPage = this.pageRepo.findOne({
      where: {
        type,
      },
      relations: ['treatment', 'sections', 'parentPage', 'subPages', 'home'],
    });

    if (!targetPage) {
      throw new NotFoundException('page does not exists');
    }

    return targetPage;
  }

  // delete page
  public async deletePage(pageId: number) {
    const queryRunner = this.datasource.createQueryRunner();

    try {
      await queryRunner.connect();
      await queryRunner.startTransaction();
      const page = await queryRunner.manager.findOne(Page, {
        where: { id: pageId },
        relations: ['treatment'],
      });

      if (!page) {
        throw new NotFoundException('Page not found');
      }

      if (page.treatment) {
        await queryRunner.manager.remove(page.treatment);
      }

      await queryRunner.manager.remove(page);

      await queryRunner.commitTransaction();

      return {
        message: 'Page deleted successfully',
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
}
