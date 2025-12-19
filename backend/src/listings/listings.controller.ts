import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Request,
  Query,
} from '@nestjs/common';
import { ListingsService } from './listings.service';
import { Prisma, UserRole } from '../generated/client';
import { AuthGuard } from '@nestjs/passport';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';

import { SearchService } from './search.service';

@Controller('listings')
export class ListingsController {
  constructor(
    private readonly listingsService: ListingsService,
    private readonly searchService: SearchService,
  ) { }

  @Get('search/autocomplete')
  async autocomplete(@Query('q') query: string) {
    return this.searchService.autocomplete(query);
  }

  @Get('search/facets')
  async facets() {
    return this.searchService.getFacetedCounts();
  }

  @Post()
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(UserRole.provider, UserRole.admin)
  create(@Request() req, @Body() createListingDto: Prisma.ListingCreateInput) {
    // If provider is already connected in DTO, use it (e.g. Admin creating for someone else)
    if (createListingDto.provider) {
      return this.listingsService.create(createListingDto);
    }
    // Otherwise attach current user's provider profile
    return this.listingsService.createWithProvider(req.user.userId, createListingDto);
  }

  @Get()
  findAll(
    @Query('skip') skip?: string,
    @Query('take') take?: string,
    @Query('sport') sport?: string,
    @Query('minPrice') minPrice?: string,
    @Query('maxPrice') maxPrice?: string,
    @Query('difficulty') difficulty?: string,
    @Query('duration') duration?: string,
    @Query('certification') certification?: string,
  ) {
    return this.listingsService.findAll({
      skip: Number(skip) || 0,
      take: Number(take) || 20,
      sport,
      minPrice: minPrice ? Number(minPrice) : undefined,
      maxPrice: maxPrice ? Number(maxPrice) : undefined,
      difficulty,
      duration,
      certification: certification === 'true',
    });
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.listingsService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(UserRole.provider, UserRole.admin)
  update(
    @Param('id') id: string,
    @Body() updateListingDto: Prisma.ListingUpdateInput,
  ) {
    return this.listingsService.update(id, updateListingDto);
  }

  @Delete(':id')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(UserRole.provider, UserRole.admin)
  remove(@Param('id') id: string) {
    return this.listingsService.remove(id);
  }
}
