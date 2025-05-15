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
import { Roles } from 'src/auth/decorators/role.decorator';
import { RoleType } from 'src/auth/enums/role-type.enum';
import { PageService } from './providers/page.service';
import { CreatePageDto } from './dtos/createPage.dto';
import { Auth } from 'src/auth/decorators/auth-decorator';
import { AuthType } from 'src/auth/enums/auth-type.enum';
import { UpdatePageDto } from './dtos/updatePage.dto';
import { PageTypeEnum } from './page.entity';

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

  @Patch(':pageId')
  @Roles(RoleType.Admin, RoleType.Editor)
  updatePage(
    @Param('pageId', ParseIntPipe) pageId: number,
    @Body() updatePageDto: UpdatePageDto,
  ) {
    return this.pageService.updatePage(pageId, updatePageDto);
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

  @Get('id/:pageId')
  @Auth(AuthType.None)
  getSinglePage(@Param('pageId', ParseIntPipe) pageId: number) {
    return this.pageService.getSinglePage(pageId);
  }

  @Get('slug/:slug')
  @Auth(AuthType.None)
  getPageBySlug(@Param('slug') slug: string) {
    return this.pageService.getPageBySlug(slug);
  }

  @Get('type/:type')
  @Auth(AuthType.None)
  getPageByType(@Param('type') type: PageTypeEnum) {
    return this.pageService.getPageByType(type);
  }

  @Delete(':pageId')
  @Roles(RoleType.Admin)
  deleteTreatment(@Param('pageId', ParseIntPipe) pageId: number) {
    return this.pageService.deletePage(pageId);
  }
}
