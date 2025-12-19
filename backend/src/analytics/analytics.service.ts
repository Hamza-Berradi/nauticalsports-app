import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AnalyticsService {
  constructor(private prisma: PrismaService) { }

  async getAdminOverview() {
    const totalUsers = await this.prisma.user.count();
    const totalListings = await this.prisma.listing.count();
    const totalBookings = await this.prisma.booking.count();
    const pendingApprovals = await this.prisma.provider.count({
      where: { isVerified: false }, // Assuming verification means approval
    });

    // Mock revenue aggregation if not strict
    // simple aggregation
    const revenue = await this.prisma.booking.aggregate({
      _sum: { totalPrice: true },
    });

    return {
      totalUsers,
      totalListings,
      totalBookings,
      pendingApprovals,
      totalRevenue: revenue._sum.totalPrice || 0,
    };
  }
}
