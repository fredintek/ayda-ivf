import {
  BadRequestException,
  Injectable,
  NotFoundException,
  RequestTimeoutException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../user.entity';
import { Repository } from 'typeorm';
import { CreateUserDto } from '../dtos/createUser.dto';
import { instanceToPlain } from 'class-transformer';
import { PaginationProvider } from 'src/common/pagination/providers/pagination.provider';
import { PaginateDto } from 'src/common/pagination/dtos/paginate.dto';
import { UpdateUserDto } from '../dtos/updateUser.dto';

@Injectable()
export class UserService {
  constructor(
    /**
     * Injecting User Repository
     */
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,

    /**
     * Injecting Pagination Provider
     */
    private readonly paginationProvider: PaginationProvider,
  ) {}

  public async getAllUsers(paginateDto: PaginateDto) {
    // Get all users
    const users = await this.paginationProvider.paginate<User>(
      paginateDto,
      this.userRepository,
    );
    return instanceToPlain(users);
  }

  public async createUser(createUserDto: CreateUserDto) {
    let newUser: User;

    // check if user already exists
    const user = await this.userRepository.findOne({
      where: { email: createUserDto.email },
    });

    if (user) {
      throw new BadRequestException('User already exists');
    }

    try {
      newUser = this.userRepository.create(createUserDto);
      await this.userRepository.save(newUser);
    } catch (error) {
      throw new RequestTimeoutException('error', {
        description: 'Could not create user',
      });
    }

    return {
      message: 'User created successfully',
      data: instanceToPlain(newUser),
    };
  }

  public async getSingleUser(userId: number) {
    // Find and return user by id
    const user = await this.userRepository.findOne({
      where: { id: userId },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return instanceToPlain(user);
  }

  public async updateUserById(userId: number, updateUserDto: UpdateUserDto) {
    // Find and return user by id
    const user = await this.userRepository.findOne({
      where: { id: userId },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    const { email, ...rest } = updateUserDto;

    // Merge and save updated user
    const updatedUser = this.userRepository.merge(user, rest);
    await this.userRepository.save(updatedUser);

    // Return plain object with excluded fields like password removed
    return instanceToPlain(updatedUser);
  }

  public async deleteUserById(userId: number) {
    // Find and return user by id
    const user = await this.userRepository.findOne({
      where: { id: userId },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    // Delete the user
    await this.userRepository.delete(userId);

    return {
      message: 'User deleted successfully',
    };
  }
}
