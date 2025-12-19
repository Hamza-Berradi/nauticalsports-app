import {
  Controller,
  Post,
  Body,
  UseGuards,
  Request,
  BadRequestException,
  Get,
} from '@nestjs/common';
import { ReviewsService } from './reviews.service';
import { Prisma } from '@prisma/client';
import { AuthGuard } from '@nestjs/passport';
import { PrismaService } from '../prisma/prisma.service';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';
import { UserRole } from '@prisma/client';
import { Param } from '@nestjs/common';

@Controller('reviews')
export class ReviewsController {
  constructor(
    private readonly reviewsService: ReviewsService,
    private readonly prisma: PrismaService,
  ) { }

  @Post()
  @UseGuards(AuthGuard('jwt'))
  async create(@Request() req, @Body() body: any) {
    // Ensure booking exists, belongs to user, and is confirmed
    const booking = await this.prisma.booking.findUnique({
      where: { id: body.bookingId },
      include: { listing: true },
    });

    if (!booking) throw new BadRequestException('Booking not found');
    if (booking.userId !== req.user.id)
      throw new BadRequestException('Not your booking');
    if (booking.status !== 'COMPLETED')
      throw new BadRequestException('Booking must be completed to leave a review');

    return this.reviewsService.create({
      rating: body.rating,
      comment: body.comment,
      listing: { connect: { id: booking.listingId } },
      user: { connect: { id: req.user.id } },
      booking: { connect: { id: booking.id } },
    });
  }

  @Get('my-reviews')
  @UseGuards(AuthGuard('jwt'))
  async findAllForUser(@Request() req) {
    return this.reviewsService.findAllForUser(req.user.id);
  }

  @Post(':id/reply')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('provider', 'admin') // Allow provider or admin
  async reply(@Request() req, @Body() body: { comment: string }, @Param('id') id: string) {
    // Verify ownership if provider
    // TODO: Logic to check if review belongs to one of provider's listings
    return this.reviewsService.reply(id, body.comment);
  }
}
