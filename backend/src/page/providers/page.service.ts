import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Page, PageTypeEnum } from '../page.entity';
import { Repository } from 'typeorm';
import { Section } from 'src/section/section.entity';
import { Treatment } from 'src/treatment/treatment.entity';
import { CreatePageDto } from '../dtos/createPage.dto';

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
  ) {}

  public async createPage(createPageDto: CreatePageDto) {
    // firstly create base page
    const page = new Page();
    page.title = createPageDto.title;
    page.type = createPageDto.type;

    // check if parent page was provided
    if (createPageDto.parentPageId) {
      const parent = await this.pageRepo.findOne({
        where: { id: createPageDto.parentPageId },
      });
      if (!parent) throw new NotFoundException('Parent page not found');
      page.parentPage = parent;
    }

    // now saving base page
    const savedPage = await this.pageRepo.save(page);

    // secondly if it's treatment page create the treatment
    if (
      createPageDto.type === PageTypeEnum.TREATMENT &&
      createPageDto.treatment
    ) {
      const treatment = new Treatment();
      treatment.priceType = createPageDto.treatment.priceType;
      treatment.price = createPageDto.treatment.price;
      treatment.isPublish = createPageDto.treatment.isPublish;
      treatment.page = savedPage;

      await this.treatmentRepo.save(treatment);
    }

    return savedPage;
  }
}
