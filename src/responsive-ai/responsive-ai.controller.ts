import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ResponsiveAiService } from './responsive-ai.service';
import { CreateResponsiveAiDto } from './dto/create-responsive-ai.dto';
import { UpdateResponsiveAiDto } from './dto/update-responsive-ai.dto';

@Controller('responsive-ai')
export class ResponsiveAiController {
  constructor(private readonly responsiveAiService: ResponsiveAiService) {}

  @Post()
  create(@Body() createResponsiveAiDto: CreateResponsiveAiDto) {
    return this.responsiveAiService.create(createResponsiveAiDto);
  }

  @Post('search')
  search(@Body() dto: CreateResponsiveAiDto) {
    return this.responsiveAiService.search(dto);
  }

  @Get()
  findAll() {
    return this.responsiveAiService.findAll();
  }

}
