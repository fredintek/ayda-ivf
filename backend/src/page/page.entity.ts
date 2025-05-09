import slugify from 'slugify';
import {
  SUPPORTED_LANGUAGES,
  SupportedLanguage,
} from 'src/constants/supportedLanguages';
import { Home } from 'src/home/home.entity';
import { Section } from 'src/section/section.entity';
import { Treatment } from 'src/treatment/treatment.entity';
import { SafeJsonTransformer } from 'src/utils/helpers';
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
  HOME = 'home',
}

export type TranslatableText = Partial<Record<SupportedLanguage, string>>; // { "en": "title", "tr": "başlık" }

@Entity()
export class Page {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    type: 'simple-json',
    nullable: false,
    transformer: SafeJsonTransformer,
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

  // home
  @OneToOne(() => Home, (home) => home.page, {
    cascade: true,
    onDelete: 'SET NULL',
  })
  @JoinColumn() // This side owns the relationship therefore holds the foreign key
  home: Home;

  //   sections
  @OneToMany(() => Section, (section) => section.page, {
    cascade: true,
    onDelete: 'SET NULL',
  })
  sections: Section[];

  // treatments
  @OneToOne(() => Treatment, (treatment) => treatment.page, {
    cascade: true,
    onDelete: 'SET NULL',
  })
  @JoinColumn() // This side owns the relationship therefore holds the foreign key
  treatment: Treatment;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn()
  deletedAt: Date;

  @BeforeInsert()
  @BeforeUpdate()
  generateSlug() {
    if (!this.slug && this.title) {
      for (const lang of SUPPORTED_LANGUAGES) {
        const title = this.title[lang];
        if (title) {
          this.slug = slugify(title, { lower: true, trim: true });
          break;
        }
      }
      // fallback if none found
      if (!this.slug) {
        this.slug = slugify(`page-${Date.now()}`, { lower: true });
      }
    }
  }
}
