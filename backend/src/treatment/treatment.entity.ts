import { Page } from 'src/page/page.entity';
import { Column, Entity, OneToOne, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Treatment {
  @PrimaryGeneratedColumn()
  id: number;

  @OneToOne(() => Page, (page) => page.treatment)
  page: Page;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: false })
  price: number;

  @Column({ type: 'varchar', nullable: false, length: 30 })
  priceType: string;

  @Column({ type: 'boolean', nullable: false, default: false })
  isPublish: boolean;
}
