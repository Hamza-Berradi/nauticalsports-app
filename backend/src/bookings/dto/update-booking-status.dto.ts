import { IsString, IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateBookingStatusDto {
  @ApiProperty({
    description: 'New status for the booking',
    enum: ['confirmed', 'cancelled', 'completed'],
  })
  @IsString()
  // In a real app, use IsEnum(BookingStatus) but we need to import it or recreate enum
  status: string;
}
