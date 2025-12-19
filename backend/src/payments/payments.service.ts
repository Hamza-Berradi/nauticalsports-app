import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class PaymentsService {
  constructor(private prisma: PrismaService) { }

  async createIntent(amount: number) {
    // In a real app, this would call Stripe to create a PaymentIntent
    // For now, we return a mock success and client secret
    return {
      clientSecret: 'mock_sk_' + Math.random().toString(36).substring(7),
      amount,
      currency: 'mad',
      status: 'pending',
    };
  }

  async confirmPayment(bookingId: string, transactionId: string) {
    // 1. Update Booking Status
    await this.prisma.booking.update({
      where: { id: bookingId },
      data: {
        status: 'CONFIRMED',
      },
    });

    // 2. Create Payment Record
    return this.prisma.payment.create({
      data: {
        bookingId,
        provider: 'STRIPE', // or dynamic
        externalId: transactionId,
        amount: 0, // Should fetch real amount from booking or intent
        currency: 'MAD',
        status: 'CAPTURED',
      },
    });
  }
}
