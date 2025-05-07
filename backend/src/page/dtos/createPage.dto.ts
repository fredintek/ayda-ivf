// dto/create-page.dto.ts
import { PageTypeEnum, TranslatableText } from '../page.entity';

export class CreateTreatmentDto {
  price: number;
  priceType: string;
  isPublish: boolean;
}

export class CreateSectionDto {
  title: TranslatableText;
  description: TranslatableText;
  disclaimer?: TranslatableText;
  image?: string[];
  table?: {
    headers: string[];
    rows: Record<string, any>[];
  };
}

export class CreatePageDto {
  title: TranslatableText;
  type: PageTypeEnum;
  parentPageId?: number;
  treatment?: CreateTreatmentDto;
}
