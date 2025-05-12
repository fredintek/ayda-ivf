import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Section } from '../section.entity';
import { Repository } from 'typeorm';
import { CreateSectionArrayDto } from '../dtos/createSection.dto';
import { Page } from 'src/page/page.entity';
import {
  normalizeTranslatableText,
  uploadFileToSystem,
} from 'src/utils/helpers';

@Injectable()
export class SectionService {
  constructor(
    /**
     * Injecting Section Repository
     */
    @InjectRepository(Section)
    private readonly sectionRepo: Repository<Section>,

    /**
     * Injecting Page Repository
     */
    @InjectRepository(Page)
    private readonly pageRepo: Repository<Page>,
  ) {}

  // create section
  public async createSection(
    pageId: number,
    // images: Array<Express.Multer.File>,
    createSectionArrayDto: CreateSectionArrayDto,
  ) {
    // first get page from provided pageId
    const page = await this.pageRepo.findOne({
      where: {
        id: pageId,
      },
    });

    if (!page) throw new NotFoundException('Page does not exists');

    // const savedSections: Section[] = [];
    // for (let i = 0; i < createSectionArrayDto.sections.length; i++) {
    //   const sectionDto = createSectionArrayDto.sections[i];

    //   const section = this.sectionRepo.create({
    //     page,
    //     type: sectionDto.type,
    //     title: normalizeTranslatableText(sectionDto.title),
    //     description: normalizeTranslatableText(sectionDto.description),
    //     disclaimer: normalizeTranslatableText(sectionDto.disclaimer),
    //     table: sectionDto.table,
    //   });

    //   console.log('sectionDto', sectionDto);
    //   const saved = await this.sectionRepo.save(section);
    //   savedSections.push(saved);
    // }

    // // handle images if provided
    // if(images && images.length){
    //     const filenames = await uploadFileToSystem(images)
    // }

    return createSectionArrayDto;
  }
}
