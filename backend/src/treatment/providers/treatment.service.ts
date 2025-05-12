import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Treatment } from '../treatment.entity';
import { Repository } from 'typeorm';
import { UpdateTreatmentDto } from '../dtos/updateTreatment.dto';
import { mergeTranslatableText } from 'src/utils/helpers';

@Injectable()
export class TreatmentService {
  constructor(
    /**
     * Injecting Treatment Repo
     */
    @InjectRepository(Treatment)
    private readonly treatmentRepo: Repository<Treatment>,
  ) {}

  // get all treatment
  public async getAllTreatment() {
    const pages = await this.treatmentRepo.find({
      relations: ['page'],
      order: { id: 'ASC' },
    });

    return {
      message: 'Fetched all pages successfully.',
      totalCount: pages.length,
      data: pages,
    };
  }

  // update treatment
  public async updateTreatment(
    treatmentId: number,
    updateTreatmentDto: UpdateTreatmentDto,
  ) {
    // get provided treatment
    const treatment = await this.treatmentRepo.findOne({
      where: {
        id: treatmentId,
      },
      relations: ['page'],
    });

    if (!treatment)
      throw new NotFoundException('Provided treatment data not found');

    treatment.page.title = mergeTranslatableText(
      treatment.page.title,
      updateTreatmentDto.title,
    );

    treatment.isPublish = updateTreatmentDto.isPublish ?? treatment.isPublish;
    treatment.price = updateTreatmentDto.price ?? treatment.price;
    treatment.priceType = mergeTranslatableText(
      treatment.priceType,
      updateTreatmentDto.priceType,
    );

    await this.treatmentRepo.save(treatment);

    return {
      message: 'Treatment updated successfully',
    };
  }

  // get single treatment
  public async getSingleTreatment(treatmentId: number) {
    const targetTreatment = this.treatmentRepo.findOne({
      where: {
        id: treatmentId,
      },
      relations: ['page'],
    });

    if (!targetTreatment) {
      throw new NotFoundException('treatment does not exists');
    }

    return targetTreatment;
  }
}
