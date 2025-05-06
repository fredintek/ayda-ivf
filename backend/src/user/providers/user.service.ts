import {
  BadRequestException,
  Injectable,
  RequestTimeoutException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../user.entity';
import { Repository } from 'typeorm';
import { CreateUserDto } from '../dtos/createUser.dto';
import { instanceToPlain } from 'class-transformer';

@Injectable()
export class UserService {
  constructor(
    /**
     * Injecting User Repository
     */
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  public async getAllUsers() {
    // Get all users
    const users = await this.userRepository.find({});
    return {
      message: 'Users retrieved successfully',
      data: users,
    };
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
}
