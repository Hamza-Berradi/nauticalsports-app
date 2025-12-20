import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma, BookingStatus, PaymentStatus } from '../generated/client';
import { AvailabilityService } from './availability.service';
import { CreateBookingDto } from './dto/create-booking.dto';
import { MailService } from '../common/mail.service';

@Injectable()
export class BookingsService {
  constructor(
    private prisma: PrismaService,
    private availabilityService: AvailabilityService,
    private mailService: MailService,
  ) { }

  async create(userId: string, dto: CreateBookingDto) {
    const { listingId, slotId, participants, participantsDetails, referralCode, totalPrice, date } = dto;

    // 1. Validate Availability
    const isAvailable = await this.availabilityService.checkAvailability(slotId, participants);
    if (!isAvailable) {
      throw new BadRequestException('Selected slot is fully booked or insufficient capacity.');
    }

    // 2. Validate Listing AND Fetch Provider/Sport for Commission Rules
    const listing = await this.prisma.listing.findUnique({
      where: { id: listingId },
      include: { sport: true, provider: true }
    });
    if (!listing) throw new NotFoundException('Listing not found');

    // 3. Financial Calculations - Dynamic Commission
    const total = Number(totalPrice);

    // Fetch rules: Provider Specific > Sport Specific > Global Default
    const rules = await this.prisma.commissionRule.findMany({
      where: {
        OR: [
          { providerId: listing.providerId },
          { sportId: listing.sportId },
          { targetType: 'GLOBAL' }
        ],
        isActive: true,
      },
      orderBy: { priority: 'desc' }
    });

    // Default to 15% platform fee if no rule found
    let commissionPercentage = 15.0;
    const activeRule = rules[0];
    if (activeRule) {
      commissionPercentage = Number(activeRule.percentage);
    }

    // Basic calculation
    let platformFee = total * (commissionPercentage / 100);

    // Referral Logic
    let connectedReferral: Prisma.ReferralCreateNestedOneWithoutBookingsInput | undefined;
    if (referralCode) {
      const ref = await this.prisma.referral.findFirst({
        where: { code: referralCode },
        include: { partner: true },
      });

      if (ref) {
        connectedReferral = { connect: { id: ref.id } };
        // Affiliate takes cut from Platform Fee (Revenue Share)
        // e.g. 30% of our commission goes to partner
        // NOT increasing price for user.
      }
    }

    // Provider Net
    const providerNet = total - platformFee;

    // 4. Create Booking Transaction
    const result = await this.prisma.$transaction(async (tx) => {
      // Lock Slot
      await tx.availabilitySlot.update({
        where: { id: slotId },
        data: { remainingCapacity: { decrement: participants } }
      });

      // Generate Short ID
      const shortId = `BK - ${Math.random().toString(36).substring(2, 8).toUpperCase()} `;

      // Create Booking
      const booking = await tx.booking.create({
        data: {
          shortId,
          bookedDate: new Date(),
          startTime: new Date(date),
          endTime: new Date(new Date(date).getTime() + (listing.durationMinutes * 60000)),
          totalPrice: new Prisma.Decimal(total),
          commissionRate: new Prisma.Decimal(commissionPercentage),
          providerNet: new Prisma.Decimal(providerNet),
          platformFee: new Prisma.Decimal(platformFee),
          status: BookingStatus.AWAITING_PAYMENT, // Correct flow: Await Payment
          user: { connect: { id: userId } },
          listing: { connect: { id: listingId } },
          referral: connectedReferral,
          participants: {
            create: participantsDetails.map(p => ({
              fullName: p.name,
              signedWaiver: true
            }))
          }
        },
        include: { listing: true, participants: true }
      });

      // NOTE: We do NOT create a fake Payment record here anymore.
      // Payment creation happens via webhook or explicit confirm endpoint after Stripe success.

      // Send Email (Fire and forget, don't await/block transaction return)
      // NOTE: Ideally this happens AFTER transaction commit, or via event emitter.
      // For simplicity in MVP, we do it async without await here, but risks sending if tx fails.
      // Better pattern: return booking, then controller calls email.
      // However, to keep controller clean for now, we'll execute it floating.

      return booking;
    });

    // Post-transaction action
    // We need to fetch the email since 'connect' doesn't return it in the transaction result automatically
    // unless we included user in the result.
    // We already did include: { listing: true, participants: true } but NOT user.
    // Let's create a quick fetch or rely on typical flow.
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (user && user.email) {
      this.mailService.sendConfirmationEmail(user.email, result.shortId, listing.title);
    }

    return result;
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
