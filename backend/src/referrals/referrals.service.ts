
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ReferralsService {
  constructor(private prisma: PrismaService) { }

  // Validate a code and return the Campaign
  async validateCode(code: string) {
    const campaign = await this.prisma.campaign.findUnique({
      where: { code },
      include: { partner: true },
    });
    if (!campaign) return null;
    if (!campaign.isActive) return null;

    // Check dates
    const now = new Date();
    if (campaign.endDate && campaign.endDate < now) return null;
    if (campaign.startDate > now) return null;

    return campaign;
  }

  async trackVisit(code: string) {
    const campaign = await this.validateCode(code);
    if (!campaign) return null;

    // Find or create Referral entity for this campaign (Assuming one main Referral entity for tracking aggregate clicks? 
    // OR create a new Referral entity for this "Link usage"? 
    // Schema says Referral has "clicks Int". 
    // Usually "Referral" entity = "The Link" itself. 
    // But Campaign = "The Promo".
    // If Referral is "A usage instance", we'd create one every click? No, that's absurd.
    // Let's assume Referral is "A tracked link instance" for this Campaign.
    // We'll create one default Referral for the campaign if it doesn't exist, or increment it.

    // Let's simplify: One Referral entity per Campaign for MVP tracking.
    let referral = await this.prisma.referral.findFirst({
      where: { campaignId: campaign.id },
    });

    if (!referral) {
      referral = await this.prisma.referral.create({
        data: {
          code,
          campaignId: campaign.id,
          partnerId: campaign.partnerId,
        }
      });
    }

    return this.prisma.referral.update({
      where: { id: referral.id },
      data: { clicks: { increment: 1 } },
    });
  }

  async linkBooking(bookingId: string, code: string) {
    // 1. Validate Code
    const campaign = await this.validateCode(code);
    if (!campaign) return null;

    // 2. Find Referral Entity
    const referral = await this.prisma.referral.findFirst({
      where: { campaignId: campaign.id }
    });

    if (!referral) return null; // Logic error if tracking didn't happen first, but handle it.

    // 3. Link Booking & Increment Conversion
    // Update Referral stats
    await this.prisma.referral.update({
      where: { id: referral.id },
      data: { conversions: { increment: 1 } }
    });

    // Update Booking (if schema allows linking referral? Yes, referralId)
    return this.prisma.booking.update({
      where: { id: bookingId },
      data: { referralId: referral.id }
    });
  }
}
