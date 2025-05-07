import { Page, TranslatableText } from 'src/page/page.entity';
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Section {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Page, (page) => page.sections, { onDelete: 'CASCADE' })
  page: Page;

  @Column({
    type: 'simple-json',
    nullable: false,
  })
  title: TranslatableText;

  @Column({
    type: 'simple-json',
    nullable: false,
  })
  description: TranslatableText;

  @Column({
    type: 'simple-json',
    nullable: true,
  })
  disclaimer?: TranslatableText;

  @Column({
    type: 'simple-json',
    nullable: true,
  })
  image?: string[];

  @Column({
    type: 'json',
    nullable: true,
  })
  table?: {
    headers: string[];
    rows: Record<string, any>[];
  };
}
