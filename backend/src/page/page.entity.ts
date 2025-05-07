import slugify from 'slugify';
import { Section } from 'src/section/section.entity';
import { Treatment } from 'src/treatment/treatment.entity';
import {
  BeforeInsert,
  BeforeUpdate,
  Column,
  DeleteDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

export enum PageTypeEnum {
  DEFAULT = 'default',
  FAQ = 'faq',
  TREATMENT = 'treatment',
}

export type TranslatableText = Record<string, string>; // { "en": "title", "tr": "başlık" }

@Entity()
export class Page {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    type: 'simple-json',
    nullable: false,
  })
  title: TranslatableText;

  @Column({ type: 'varchar', length: 255 })
  slug: string;

  @Column({
    type: 'enum',
    default: PageTypeEnum.DEFAULT,
    enum: PageTypeEnum,
    nullable: false,
  })
  type: PageTypeEnum;

  @ManyToOne(() => Page, (parentPage) => parentPage.subPages, {
    nullable: true,
    onDelete: 'CASCADE',
  })
  parentPage?: Page;

  @OneToMany(() => Page, (subPages) => subPages.parentPage)
  subPages: Page[];

  //   sections
  @OneToMany(() => Section, (section) => section.page, { cascade: true })
  sections: Section[];

  // treatments
  @OneToOne(() => Treatment, (treatment) => treatment.page, { cascade: true })
  @JoinColumn() // This side owns the relationship therefore holds the foreign key
  treatment: Treatment;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn()
  deletedAt: Date;

  @BeforeInsert()
  @BeforeUpdate()
  generateSlug() {
    if (!this.slug) {
      this.slug = slugify(this.title.en, { lower: true, trim: true });
    }
  }
}
