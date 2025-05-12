import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Section } from '../section.entity';
import { Repository } from 'typeorm';
import { CreateSectionArrayDto } from '../dtos/createSection.dto';

@Injectable()
export class SectionService {
  constructor(
    /**
     * Injecting Section Repository
     */
    @InjectRepository(Section)
    private readonly sectionRepo: Repository<Section>,
  ) {}

  // create section
  public async createSection(
    image: Express.Multer.File,
    createSectionArrayDto: CreateSectionArrayDto,
  ) {
    console.log('image', image);
    return createSectionArrayDto;
  }
}
