import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  UseGuards,
  Request,
  UnauthorizedException,
  ForbiddenException,
} from '@nestjs/common';
import { BookingsService } from './bookings.service';
import { Prisma, BookingStatus, PaymentStatus } from '../generated/client';
import { AuthGuard } from '@nestjs/passport';
import { CreateBookingDto } from './dto/create-booking.dto';
import { UpdateBookingStatusDto } from './dto/update-booking-status.dto';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';

@ApiTags('bookings')
@ApiBearerAuth()
@Controller('bookings')
@UseGuards(AuthGuard('jwt'))
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) { }

  @Post()
  async create(@Request() req, @Body() createBookingDto: CreateBookingDto) {
    const { referralCode, slotId, participantsDetails, ...rest } = createBookingDto;

    // Use Service to handle logic including Availability Check
    return this.bookingsService.create(req.user.id, createBookingDto);
  }

  @Get()
  findAll(@Request() req) {
    if (req.user.role === 'provider') {
      return this.bookingsService.findAllForProvider(req.user.id);
    }
    return this.bookingsService.findAllForUser(req.user.id);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.bookingsService.findOne(id);
  }

  @Patch(':id/status')
  async updateStatus(
    @Request() req,
    @Param('id') id: string,
    @Body() body: UpdateBookingStatusDto,
  ) {
    // Ensure user is provider
    if (req.user.role !== 'provider') {
      throw new ForbiddenException('Only providers can update booking status');
    }
    return this.bookingsService.updateStatus(id, body.status, req.user.id);
  }

  @Get('stats/provider')
  async getStats(@Request() req) {
    if (req.user.role !== 'provider') {
      throw new ForbiddenException('Only providers can view stats');
    }
    return this.bookingsService.getProviderStats(req.user.id);
  }
}
