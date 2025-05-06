import { Exclude } from 'class-transformer';
import { RoleType } from 'src/auth/enums/role-type.enum';
import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    type: 'varchar',
    nullable: true,
    length: 30,
  })
  firstname?: string | null;

  @Column({
    type: 'varchar',
    nullable: true,
    length: 30,
  })
  lastname?: string | null;

  @Column({
    type: 'varchar',
    length: 225,
    unique: true,
    nullable: false,
  })
  email: string;

  @Column({
    type: 'varchar',
    length: 225,
    nullable: true,
  })
  @Exclude()
  password?: string | null;

  @Column({
    type: 'enum',
    nullable: false,
    enum: RoleType,
    default: RoleType.Viewer,
  })
  role: RoleType;

  @Column({
    type: 'varchar',
    length: 225,
    nullable: true,
  })
  @Exclude()
  emailVerificationToken?: string | null;

  @Column({
    type: 'timestamp',
    nullable: true,
  })
  @Exclude()
  emailVerificationTokenExpiration?: Date | null;

  @Column({
    type: 'varchar',
    length: 225,
    nullable: true,
  })
  @Exclude()
  passwordResetToken?: string | null;

  @Column({
    type: 'timestamp',
    nullable: true,
  })
  @Exclude()
  passwordResetTokenExpiration?: Date | null;

  @Column({
    type: 'timestamp',
    nullable: true,
    default: null,
  })
  @Exclude()
  changedPasswordAt: Date | null;

  @CreateDateColumn()
  @Exclude()
  createdAt: Date;

  @UpdateDateColumn()
  @Exclude()
  updatedAt: Date;

  @DeleteDateColumn()
  @Exclude()
  deletedAt: Date;
}
