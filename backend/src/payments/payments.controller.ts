import { Controller, Post, Body, UseGuards } from '@nestjs/common';
import { PaymentsService } from './payments.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('payments')
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @UseGuards(JwtAuthGuard)
  @Post('create-intent')
  createIntent(@Body() body: { amount: number }) {
    return this.paymentsService.createIntent(body.amount);
  }

  @UseGuards(JwtAuthGuard)
  @Post('confirm')
  confirm(@Body() body: { bookingId: string; transactionId: string }) {
    return this.paymentsService.confirmPayment(
      body.bookingId,
      body.transactionId,
    );
  }
}
