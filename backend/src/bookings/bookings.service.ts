import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma, BookingStatus, PaymentStatus } from '../generated/client';
import { AvailabilityService } from './availability.service';
import { CreateBookingDto } from './dto/create-booking.dto';

@Injectable()
export class BookingsService {
  constructor(
    private prisma: PrismaService,
    private availabilityService: AvailabilityService
  ) {}

  async create(userId: string, dto: CreateBookingDto) {
    const { listingId, slotId, participants, participantsDetails, referralCode, totalPrice, date } = dto;

    // 1. Validate Availability
    const isAvailable = await this.availabilityService.checkAvailability(slotId, participants);
    if (!isAvailable) {
      throw new BadRequestException('Selected slot is fully booked or insufficient capacity.');
    }

    // 2. Validate Listing
    const listing = await this.prisma.listing.findUnique({ 
        where: { id: listingId },
        include: { sport: true } 
    });
    if (!listing) throw new NotFoundException('Listing not found');

    // Strict Level Check (if sport has logic)
    // For now skipping complex level validation to ensure MVP flow works, 
    // but typically we'd check listing.difficultyLevel vs participant level.

    // 3. Financial Calculations
    let affiliateEarnings = 0;
    let providerEarnings = 0;
    let platformFee = 0;
    const total = Number(totalPrice);

    // Provider gets 85% by default
    providerEarnings = total * 0.85;

    // Referral Logic
    let connectedReferral: Prisma.ReferralCreateNestedOneWithoutBookingsInput | undefined;
    if (referralCode) {
      const ref = await this.prisma.referral.findFirst({
        where: { code: referralCode },
        include: { partner: true },
      });

      if (ref) {
         connectedReferral = { connect: { id: ref.id } };
         // Simple affiliate logic: 5% from platform fee? or extra?
         // For MVP, let's say affiliate takes 5% of total, reducing platform fee.
         affiliateEarnings = total * 0.05;
      }
    }

    // Platform Fee remainder
    platformFee = total - providerEarnings - affiliateEarnings;

    // 4. Create Booking Transaction
    return this.prisma.$transaction(async (tx) => {
       // Lock Slot
       await tx.availabilitySlot.update({
         where: { id: slotId },
         data: { remainingCapacity: { decrement: participants } }
       });

       // Generate Short ID
       const shortId = `BK-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;

       // Create Booking
       const booking = await tx.booking.create({
         data: {
           shortId,
           bookedDate: new Date(),
           startTime: new Date(date), // Assuming date is start time
           endTime: new Date(new Date(date).getTime() + (listing.durationMinutes * 60000)),
           totalPrice: new Prisma.Decimal(total),
           commissionRate: new Prisma.Decimal(15.0),
           providerNet: new Prisma.Decimal(providerEarnings),
           platformFee: new Prisma.Decimal(platformFee),
           status: BookingStatus.CONFIRMED, // Immediate confirm for MVP
           user: { connect: { id: userId } },
           listing: { connect: { id: listingId } },
           referral: connectedReferral,
           participants: {
             create: participantsDetails.map(p => ({
               fullName: p.name,
               // level: p.level, // Schema doesn't have level in BookingParticipant anymore? check schema
               signedWaiver: true 
             }))
           }
         },
         include: { listing: true, participants: true }
       });

       // Create Payment Record
       await tx.payment.create({
         data: {
            bookingId: booking.id,
            amount: new Prisma.Decimal(total),
            currency: 'MAD',
            provider: 'CMI', // Mock
            externalId: `mock_tx_${Date.now()}`,
            status: PaymentStatus.AUTHORIZED
         }
       });

       return booking;
    });
  }

  findAllForUser(userId: string) {
    return this.prisma.booking.findMany({
      where: { userId },
      include: { listing: { include: { location: true } }, reviews: true, participants: true },
    });
  }

  findAllForProvider(providerUserId: string) {
    // Find bookings where listing provider is this user
    return this.prisma.booking.findMany({
      where: {
        listing: {
          provider: {
            userId: providerUserId,
          },
        },
      },
      include: { listing: true, user: true },
    });
  }

  findOne(id: string) {
    return this.prisma.booking.findUnique({
      where: { id },
      include: { listing: true, participants: true },
    });
  }

  update(id: string, data: Prisma.BookingUpdateInput) {
    return this.prisma.booking.update({
      where: { id },
      data,
      include: { listing: true },
    });
  }

  async updateStatus(id: string, status: string, providerUserId: string) {
    const booking = await this.prisma.booking.findFirst({
      where: {
        id,
        listing: {
          provider: {
            userId: providerUserId,
          },
        },
      },
    });

    if (!booking) {
      throw new Error('Booking not found or not authorized');
    }

    return this.prisma.booking.update({
      where: { id },
      data: { status: status as BookingStatus },
      include: { listing: true, user: true },
    });
  }

  async getProviderStats(providerUserId: string) {
    const bookings = await this.prisma.booking.findMany({
      where: {
        listing: {
          provider: {
            userId: providerUserId,
          },
        },
      },
      include: { listing: true },
    });

    const totalBookings = bookings.length;
    const totalRevenue = bookings
      .filter((b) => b.status === BookingStatus.CONFIRMED || b.status === BookingStatus.COMPLETED)
      .reduce((sum, b) => sum + Number(b.totalPrice || 0), 0);

    const activeListings = await this.prisma.listing.count({
      where: {
        provider: {
          userId: providerUserId,
        },
        status: 'PUBLISHED',
      },
    });

    return {
      bookings: totalBookings,
      revenue: totalRevenue,
      activeListings,
    };
  }
}
