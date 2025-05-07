import {
  IsBoolean,
  IsNumber,
  IsOptional,
  IsPositive,
  Max,
  Min,
} from 'class-validator';

export class PaginateDto {
  @IsBoolean()
  @IsOptional()
  paginate?: boolean = true;

  @IsOptional()
  @IsNumber()
  @Min(1)
  @IsPositive()
  @Max(100)
  page?: number = 1;

  @IsOptional()
  @IsNumber()
  @IsPositive()
  @Min(1)
  limit?: number = 15;
}
