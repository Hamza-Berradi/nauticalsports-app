import { Module } from '@nestjs/common';
import { BookingsController } from './bookings.controller';
import { AvailabilityController } from './availability.controller';
import { BookingsService } from './bookings.service';
import { AvailabilityService } from './availability.service';

@Module({
  controllers: [BookingsController, AvailabilityController],
  providers: [BookingsService, AvailabilityService],
  exports: [AvailabilityService],
})
export class BookingsModule { }
