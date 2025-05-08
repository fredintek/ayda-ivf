import { Body, Controller, Get, Post } from '@nestjs/common';
import { Roles } from 'src/auth/decorators/role.decorator';
import { RoleType } from 'src/auth/enums/role-type.enum';
import { PageService } from './providers/page.service';
import { CreatePageDto } from './dtos/createPage.dto';
import { Auth } from 'src/auth/decorators/auth-decorator';
import { AuthType } from 'src/auth/enums/auth-type.enum';

@Controller('page')
export class PageController {
  constructor(
    /**
     * Injecting page service
     */
    private readonly pageService: PageService,
  ) {}

  @Post()
  @Roles(RoleType.Admin)
  createPage(@Body() createPageDto: CreatePageDto) {
    return this.pageService.createPage(createPageDto);
  }

  @Get('all')
  @Auth(AuthType.None)
  getAllPages() {
    return this.pageService.getAllPages();
  }

  @Get('base')
  @Auth(AuthType.None)
  getAllBasePages() {
    return this.pageService.getAllBasePages();
  }

  @Get('sub')
  @Auth(AuthType.None)
  getAllSubPages() {
    return this.pageService.getAllSubPages();
  }
}
