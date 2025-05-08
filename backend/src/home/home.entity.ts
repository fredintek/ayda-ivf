import { Column, Entity, OneToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Page, TranslatableText } from 'src/page/page.entity';

@Entity()
export class Home {
  @PrimaryGeneratedColumn()
  id: number;

  @OneToOne(() => Page, (page) => page.home)
  page: Page;

  // ===== Header Section =====
  @Column({ type: 'simple-json' })
  title: TranslatableText;

  @Column({ type: 'simple-json' })
  shortText: TranslatableText;

  @Column({ type: 'simple-json' })
  weekdayHours: TranslatableText;

  @Column({ type: 'simple-json' })
  weekendHours: TranslatableText;

  @Column({ type: 'simple-json', nullable: true })
  hero?: string[]; // Array of image URLs

  // ===== Welcome Section =====
  @Column({ type: 'varchar' })
  welcomeFullName: string;

  @Column({ type: 'varchar' })
  welcomeOccupation: string;

  @Column({ type: 'simple-json' })
  welcomeDescription: TranslatableText;

  @Column({ type: 'simple-json' })
  welcomeImages: string[]; // Array of image URLs

  // ===== Location Section =====
  @Column({ type: 'varchar', nullable: true })
  location?: string;

  // ===== Info Section =====
  @Column({ type: 'simple-json' })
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
}
