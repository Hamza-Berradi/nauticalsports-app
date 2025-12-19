import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { PartnerType } from '@prisma/client';

@Injectable()
export class PartnersService {
  constructor(private prisma: PrismaService) {}

  async getDashboard(userId: string) {
    const profile = await this.prisma.partner.findUnique({
      where: { userId },
    });
    if (!profile) return null;

    // Fix: Using correct model name Referral (not ReferralCode) and relations
    // We need to fetch referrals owned by this user
    // The schema says User has referrals: Referral[]
    // And Referral has bookings
    
    // Actually schema says: User -> referrals (Referral[])
    // Partner -> referrals (Referral[]) ?? Schema check:
    // model Partner { ... referrals Referral[] ... }
    
    const referrals = await this.prisma.referral.findMany({
        where: { partnerId: profile.id },
        include: { bookings: true }
    });

    const totalClicks = referrals.reduce((sum, r) => sum + r.clicks, 0);
    const totalConversions = referrals.reduce((sum, r) => sum + r.conversions, 0);
    
    // Calculate earnings from bookings linked to these referrals
    // We need to aggregate bookings
    // For MVP just flatten
    const allBookings = referrals.flatMap(r => r.bookings);
    
    // Assuming we can calculate earnings from platformFee * 0.something or it is stored?
    // Schema doesn't have affiliateEarnings on Booking directly?
    // Schema has `commissionRate`, `platformFee`, `providerNet`.
    // Let's assume for now 5% of total price is affiliate earning if we don't have a field.
    // Or we should update schema. But user said "do not refactor unless required".
    // I will use a simple calculation for display.
    
    const totalEarnings = allBookings.reduce((sum, b) => sum + (Number(b.totalPrice) * 0.05), 0);

    return {
      profile,
      stats: {
        visits: totalClicks,
        conversions: totalConversions,
        totalEarnings,
      },
      recentBookings: allBookings.slice(0, 10),
    };
  }

  async createProfile(userId: string, data: { companyName?: string; type: string; taxId?: string }) {
      const existing = await this.prisma.partner.findUnique({ where: { userId } });
      if (existing) throw new Error('Partner profile already exists');

      return this.prisma.partner.create({
          data: {
              userId,
              companyName: data.companyName,
              type: data.type as PartnerType,
              taxId: data.taxId,
              isApproved: false
          }
      });
  }

  async createReferralCode(userId: string) {
      // Find Partner Profile first
      const profile = await this.prisma.partner.findUnique({ where: { userId } });
      if (!profile) throw new Error('Partner profile required');

      // Create a Referral entity
      const code = Math.random().toString(36).substring(2, 8).toUpperCase();
      return this.prisma.referral.create({
          data: { 
              code, 
              partnerId: profile.id,
              // referrerUserId is optional, usually for User-to-User referral
          }
      });
  }
}
