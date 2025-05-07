import { Injectable } from '@nestjs/common';
import { FindManyOptions, ILike, ObjectLiteral, Repository } from 'typeorm';
import { PaginateDto } from '../dtos/paginate.dto';

@Injectable()
export class PaginationProvider {
  constructor() {}

  public async paginate<T extends ObjectLiteral>(
    paginateDto: PaginateDto,
    repository: Repository<T>,
    options?: FindManyOptions<T>,
  ) {
    // get paginate DTO items
    const {
      paginate = true,
      limit: paginatedLimit = 15,
      page: currentPage = 1,
    } = paginateDto;

    const skip = paginate ? (currentPage - 1) * paginatedLimit : undefined;
    const take = paginate ? paginatedLimit : undefined;

    // find all data from the repository
    let data = await repository.find({
      ...options,
      skip,
      take,
    });

    const total = await repository.count({ where: options?.where });

    return paginate
      ? {
          data,
          meta: {
            total,
            page: currentPage,
            limit: paginatedLimit,
            totalPages: Math.ceil(total / paginatedLimit),
          },
        }
      : {
          data,
        };
  }
}
