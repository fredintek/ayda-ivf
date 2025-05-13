import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { UserService } from './providers/user.service';
import { Roles } from 'src/auth/decorators/role.decorator';
import { RoleType } from 'src/auth/enums/role-type.enum';
import { CreateUserDto } from './dtos/createUser.dto';
import { PaginateDto } from 'src/common/pagination/dtos/paginate.dto';
import { UpdateUserDto } from './dtos/updateUser.dto';

@Controller('user')
export class UserController {
  constructor(
    /**
     * Injecting User Service
     */
    private readonly userService: UserService,
  ) {}

  @Post('paginate')
  @Roles(RoleType.Viewer, RoleType.Editor, RoleType.Admin)
  getAllUsers(@Body() paginateDto: PaginateDto) {
    return this.userService.getAllUsers(paginateDto);
  }

  @Post()
  @Roles(RoleType.Admin)
  createUser(@Body() createUserDto: CreateUserDto) {
    return this.userService.createUser(createUserDto);
  }

  @Get(':userId')
  @Roles(RoleType.Viewer, RoleType.Editor, RoleType.Admin)
  getUserById(@Param('userId', ParseIntPipe) userId: number) {
    return this.userService.getSingleUser(userId);
  }

  @Patch(':userId')
  @Roles(RoleType.Admin, RoleType.Editor)
  updateUserById(
    @Param('userId', ParseIntPipe) userId: number,
    @Body() updateUserDto: UpdateUserDto,
  ) {
    return this.userService.updateUserById(userId, updateUserDto);
  }

  @Delete(':userId')
  @Roles(RoleType.Admin)
  deleteUserById(@Param('userId', ParseIntPipe) userId: number) {
    return this.userService.deleteUserById(userId);
  }
}
