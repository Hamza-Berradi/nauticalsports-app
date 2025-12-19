import {
  IsString,
  IsNumber,
  IsDateString,
  IsOptional,
  Min,
  IsArray,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class ParticipantDto {
  @IsString()
  name: string;

  @IsOptional()
  @IsString()
  level?: string;
}

export class CreateBookingDto {
  @ApiProperty({ description: 'ID of the listing to book' })
  @IsString()
  listingId: string;

  @ApiProperty({ description: 'Date of the booking (ISO string)' })
  @IsDateString()
  date: string;

  @ApiProperty({ description: 'ID of the availability slot' })
  @IsString()
  slotId: string;

  @ApiProperty({ description: 'Number of participants', minimum: 1 })
  @IsNumber()
  @Min(1)
  participants: number;

  @ApiProperty({ description: 'List of participants details' })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ParticipantDto)
  participantsDetails: ParticipantDto[];

  @ApiProperty({ description: 'Total price in MAD' })
  @IsNumber()
  @Min(0)
  totalPrice: number;

  @ApiPropertyOptional({ description: 'Referral code if applicable' })
  @IsString()
  @IsOptional()
  referralCode?: string;
}
