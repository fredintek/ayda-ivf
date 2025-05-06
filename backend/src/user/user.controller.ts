import { Body, Controller, Get, Post } from '@nestjs/common';
import { UserService } from './providers/user.service';
import { Roles } from 'src/auth/decorators/role.decorator';
import { RoleType } from 'src/auth/enums/role-type.enum';
import { CreateUserDto } from './dtos/createUser.dto';
import { AuthType } from 'src/auth/enums/auth-type.enum';
import { Auth } from 'src/auth/decorators/auth-decorator';

@Controller('user')
export class UserController {
  constructor(
    /**
     * Injecting User Service
     */
    private readonly userService: UserService,
  ) {}

  @Get()
  @Roles(RoleType.Viewer, RoleType.Editor, RoleType.Admin)
  getAllUsers() {
    return this.userService.getAllUsers();
  }

  @Post()
  //   @Roles(RoleType.Admin)
  @Auth(AuthType.None)
  createUser(@Body() createUserDto: CreateUserDto) {
    return this.userService.createUser(createUserDto);
  }
}
