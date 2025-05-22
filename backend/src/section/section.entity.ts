import { Page, TranslatableText } from 'src/page/page.entity';
import {
  SafeJsonArrayTransformer,
  SafeJsonTransformer,
} from 'src/utils/helpers';
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

export enum SectionTypeEnum {
  DEFAULT = 'default',
  FAQ = 'faq',
}

@Entity()
export class Section {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Page, (page) => page.sections, { onDelete: 'CASCADE' })
  page: Page;

  @Column({
    type: 'simple-json',
    nullable: false,
    transformer: SafeJsonTransformer,
  })
  title: TranslatableText;

  @Column({
    type: 'enum',
    nullable: false,
    enum: SectionTypeEnum,
    default: SectionTypeEnum.DEFAULT,
  })
  type: SectionTypeEnum;

  @Column({
    type: 'simple-json',
    nullable: false,
    transformer: SafeJsonTransformer,
  })
  description: TranslatableText;

  @Column({
    type: 'simple-json',
    nullable: true,
    transformer: SafeJsonTransformer,
  })
  disclaimer?: TranslatableText;

  @Column({
    type: 'simple-json',
    nullable: true,
    transformer: SafeJsonArrayTransformer,
  })
  image?: string[];

  @Column({
    type: 'json',
    nullable: true,
    // transformer: SafeJsonTransformer,
  })
  table?: {
    headers: TranslatableText[];
    rows: Record<string, TranslatableText>[];
  };
}
