import { Body, Controller, Post } from '@nestjs/common';
import { Roles } from 'src/auth/decorators/role.decorator';
import { RoleType } from 'src/auth/enums/role-type.enum';
import { PageService } from './providers/page.service';
import { CreatePageDto } from './dtos/createPage.dto';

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
}
