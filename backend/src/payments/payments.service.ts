import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { PayPalService } from './paypal.service';

@Injectable()
export class PaymentsService {
  constructor(
    private prisma: PrismaService,
    private paypalService: PayPalService,
  ) { }

  async createIntent(amount: number) {
    // Maps to PayPal Create Order
    // Note: 'createIntent' is naming left over from Stripe, but we can reuse the method signature for now
    // or refactor to 'createOrder'. Keeping signature to minimize controller changes.
    return this.paypalService.createOrder(amount, 'USD'); // PayPal Sandbox often easier with USD default, or MAD if account supports it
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
