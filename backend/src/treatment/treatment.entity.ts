import { Page, TranslatableText } from 'src/page/page.entity';
import { SafeJsonTransformer } from 'src/utils/helpers';
import { Column, Entity, OneToOne, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Treatment {
  @PrimaryGeneratedColumn()
  id: number;

  @OneToOne(() => Page, (page) => page.treatment, { onDelete: 'CASCADE' })
  page: Page;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: false })
  price: number;

  @Column({
    type: 'simple-json',
    nullable: false,
    transformer: SafeJsonTransformer,
  })
  priceType: TranslatableText;

  @Column({ type: 'boolean', nullable: false, default: false })
  isPublish: boolean;
}
