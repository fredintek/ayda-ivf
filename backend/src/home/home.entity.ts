import { Column, Entity, OneToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Page, TranslatableText } from 'src/page/page.entity';
import {
  SafeJsonArrayTransformer,
  SafeJsonTransformer,
} from 'src/utils/helpers';

@Entity()
export class Home {
  @PrimaryGeneratedColumn()
  id: number;

  @OneToOne(() => Page, (page) => page.home, { onDelete: 'CASCADE' })
  page: Page;

  // ===== Header Section =====
  @Column({ type: 'simple-json', transformer: SafeJsonTransformer })
  title: TranslatableText;

  @Column({ type: 'simple-json', transformer: SafeJsonTransformer })
  shortText: TranslatableText;

  @Column({ type: 'simple-json', transformer: SafeJsonTransformer })
  weekdayHours: TranslatableText;

  @Column({
    type: 'simple-json',
    nullable: true,
    transformer: SafeJsonTransformer,
  })
  weekendHours?: TranslatableText;

  @Column({
    type: 'simple-json',
    nullable: true,
    transformer: SafeJsonArrayTransformer,
  })
  hero?: string[]; // Array of image URLs

  // ===== Welcome Section =====
  @Column({ type: 'varchar' })
  welcomeFullName: string;

  @Column({ type: 'simple-json', transformer: SafeJsonTransformer })
  welcomeOccupation: TranslatableText;

  @Column({ type: 'simple-json', transformer: SafeJsonTransformer })
  welcomeDescription: TranslatableText;

  @Column({ type: 'simple-json', transformer: SafeJsonArrayTransformer })
  welcomeImages: string[]; // Array of image URLs

  // ===== Location Section =====
  @Column({ type: 'varchar', nullable: true })
  location?: string;

  // ===== Info Section =====
  @Column({ type: 'simple-json', transformer: SafeJsonTransformer })
  address: TranslatableText;

  @Column({ type: 'varchar' })
  phone: string;

  @Column({ type: 'varchar' })
  email: string;

  @Column({ type: 'varchar', nullable: true })
  facebook: string;

  @Column({ type: 'varchar', nullable: true })
  instagram: string;

  @Column({ type: 'varchar', nullable: true })
  youtube: string;

  // ===== Home Treatment Section =====
  @Column({
    type: 'simple-json',
    transformer: SafeJsonTransformer,
    nullable: true,
  })
  treatmentSubTitle: TranslatableText;

  @Column({
    type: 'simple-json',
    transformer: SafeJsonTransformer,
    nullable: true,
  })
  treatmentTitle: TranslatableText;

  @Column({
    type: 'simple-json',
    transformer: SafeJsonTransformer,
    nullable: true,
  })
  treatmentDescription: TranslatableText;
}
