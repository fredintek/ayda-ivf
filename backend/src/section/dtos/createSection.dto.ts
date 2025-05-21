import {
  IsArray,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsPositive,
  IsString,
  ValidateIf,
  ValidateNested,
} from 'class-validator';
import { SectionTypeEnum } from '../section.entity';
import { TranslatableText } from 'src/page/page.entity';
import {
  IsTranslatableText,
  transformJsonStringToObject,
  transformRows,
} from 'src/utils/helpers';
import { Transform, Type } from 'class-transformer';

class TableRowDto {
  [key: string]: TranslatableText;
}

export class TableDto {
  @IsArray()
  @IsString({ each: true })
  @Transform(transformJsonStringToObject)
  headers: TranslatableText[];

  @IsArray()
  @Transform(transformRows)
  @ValidateNested({ each: true })
  @Type(() => TableRowDto)
  rows: TableRowDto[];
}

export class CreateSectionDto {
  @IsTranslatableText()
  @Transform(transformJsonStringToObject)
  @IsNotEmpty()
  title: TranslatableText;

  @IsTranslatableText()
  @Transform(transformJsonStringToObject)
  @IsNotEmpty()
  description: TranslatableText;

  @IsEnum(SectionTypeEnum)
  @IsOptional()
  type?: SectionTypeEnum = SectionTypeEnum.DEFAULT;

  // @ValidateIf((o) => o.type !== SectionTypeEnum.FAQ)
  @IsTranslatableText()
  @IsOptional()
  @Transform(transformJsonStringToObject)
  disclaimer?: TranslatableText;

  // @ValidateIf((o) => o.type !== SectionTypeEnum.FAQ)
  @IsOptional()
  @Transform(transformJsonStringToObject)
  table?: TableDto;
}

export class CreateSectionArrayDto {
  @Transform(transformJsonStringToObject)
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateSectionDto)
  sections: CreateSectionDto[];
}

export type CreateSectionDtoWithFiles = CreateSectionDto & {
  files?: Express.Multer.File[];
};
