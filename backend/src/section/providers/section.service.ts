import {
  BadRequestException,
  HttpException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
  RequestTimeoutException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Section, SectionTypeEnum } from '../section.entity';
import { DataSource, Repository } from 'typeorm';
import {
  CreateSectionDto,
  CreateSectionDtoWithFiles,
} from '../dtos/createSection.dto';
import { Page, PageTypeEnum } from 'src/page/page.entity';
import {
  deleteFileFromSystem,
  mergeTranslatableText,
  normalizeTranslatableText,
  uploadFileToSystem,
} from 'src/utils/helpers';
import {
  UpdateSectionDto,
  UpdateSectionDtoWithFiles,
} from '../dtos/updateSection.dto';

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

    /**
     * Injecting Datasource
     */
    private readonly datasource: DataSource,
  ) {}

  // create section
  public async createSection(
    pageId: number,
    // images: Array<Express.Multer.File>,
    createSectionDto: (CreateSectionDto | CreateSectionDtoWithFiles)[],
  ) {
    const queryRunner = this.datasource.createQueryRunner();

    try {
      await queryRunner.connect();
      await queryRunner.startTransaction();
      // first get page from provided pageId
      const page = await queryRunner.manager.findOne(Page, {
        where: {
          id: pageId,
        },
      });

      if (!page) throw new NotFoundException('Page does not exists');

      const sectionsToSave: Section[] = [];
      for (let i = 0; i < createSectionDto.length; i++) {
        const sectionDto = createSectionDto[i];
        const section = queryRunner.manager.create(Section, {
          page,
          type: sectionDto.type,
          title: normalizeTranslatableText(sectionDto.title),
          description: normalizeTranslatableText(sectionDto.description),
          disclaimer: normalizeTranslatableText(sectionDto.disclaimer),
          table: {
            headers: sectionDto.table?.headers.map((header) =>
              normalizeTranslatableText(header),
            ),
            rows: sectionDto.table?.rows.map((row) => {
              const normalizedRow = {};
              for (const [key, value] of Object.entries(row)) {
                normalizedRow[key.trim()] = normalizeTranslatableText(value);
              }
              return normalizedRow;
            }),
          },
        });
        // handle images if provided
        if ('files' in sectionDto && sectionDto.files?.length) {
          try {
            const filenames = await uploadFileToSystem(sectionDto.files);
            section.image = filenames;
          } catch (uploadError) {
            throw new InternalServerErrorException('Image upload failed');
          }
        }

        sectionsToSave.push(section);
      }

      const savedSections = await queryRunner.manager.save(sectionsToSave);
      await queryRunner.commitTransaction();

      return {
        message: 'Sections created successfully',
        sections: savedSections,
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

  //   update section
  public async updateSection(
    sectionId: number,
    updateSectionDto: UpdateSectionDto | UpdateSectionDtoWithFiles,
  ) {
    const queryRunner = this.datasource.createQueryRunner();
    try {
      await queryRunner.connect();
      await queryRunner.startTransaction();

      const targetSection = await queryRunner.manager.findOne(Section, {
        where: {
          id: sectionId,
        },
        relations: ['page'],
      });

      if (!targetSection)
        throw new NotFoundException('Target section not found');

      // Normalize the translatable fields
      const { title, description, disclaimer, table } = updateSectionDto;

      // Apply updates to the target section
      targetSection.title =
        mergeTranslatableText(targetSection.title, title) ??
        targetSection.title;
      targetSection.description =
        mergeTranslatableText(targetSection.description, description) ??
        targetSection.description;

      if (targetSection.type !== SectionTypeEnum.FAQ) {
        targetSection.disclaimer =
          mergeTranslatableText(targetSection.disclaimer, disclaimer) ??
          targetSection.disclaimer;
        // targetSection.type = type ?? targetSection.type;
        targetSection.table = table ?? targetSection.table;
      }

      // handle images if provided
      if ('files' in updateSectionDto && updateSectionDto.files?.length) {
        const filenames = await uploadFileToSystem(updateSectionDto.files);
        targetSection.image = [...(targetSection.image || []), ...filenames];
      }
      await queryRunner.manager.save(targetSection);
      await queryRunner.commitTransaction();
      return {
        message: 'section updated successfully',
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

  //   delete section
  public async deleteSection(sectionId: number) {
    const targetSection = await this.sectionRepo.findOne({
      where: {
        id: sectionId,
      },
      relations: ['page'],
    });
    if (!targetSection) throw new NotFoundException('Target section not found');

    if (targetSection.image && targetSection.image.length > 0) {
      await deleteFileFromSystem(targetSection.image);
    }

    await this.sectionRepo.remove(targetSection);
    return {
      message: 'Section deleted successfully',
    };
  }

  public async removeFileFromSection(
    sectionId: number,
    file: string | string[],
  ) {
    const targetSection = await this.sectionRepo.findOne({
      where: {
        id: sectionId,
      },
      relations: ['page'],
    });
    if (!targetSection) throw new NotFoundException('Target section not found');

    const targetFiles = Array.isArray(file) ? file : [file];
    const originalFiles = targetSection.image ?? [];

    // Remove the files from the image array
    const updatedFiles = originalFiles.filter(
      (img: string) => !targetFiles.includes(img),
    );

    // Update the DB
    targetSection.image = updatedFiles;
    await this.sectionRepo.save(targetSection);

    // Delete files from the storage system
    await deleteFileFromSystem(targetFiles);

    return {
      message: 'File deleted successfully',
    };
  }

  // get section by ID
  public async getSectionById(sectionId: number) {
    const targetSection = await this.sectionRepo.findOne({
      where: { id: sectionId },
      relations: ['page'],
    });

    if (!targetSection) {
      throw new NotFoundException('Section not found');
    }

    return targetSection;
  }
}
