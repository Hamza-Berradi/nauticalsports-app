import { Module } from '@nestjs/common';
import { ListingsController } from './listings.controller';
import { ListingsService } from './listings.service';
import { SearchService } from './search.service';

@Module({
  controllers: [ListingsController],
  providers: [ListingsService, SearchService],
})
export class ListingsModule { }
