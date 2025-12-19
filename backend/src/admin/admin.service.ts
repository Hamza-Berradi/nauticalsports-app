import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AdminService {
  constructor(private prisma: PrismaService) { }

  async getPendingProviders() {
    return this.prisma.provider.findMany({
      where: { isVerified: false }, // Using isVerified as approval flag
      include: { user: true, documents: true },
    });
  }

  async approveProvider(id: string) {
    return this.prisma.provider.update({
      where: { id },
      data: { isVerified: true, verificationLevel: 'verified' },
    });
  }

  async rejectProvider(id: string, reason: string) {
    return this.prisma.provider.update({
      where: { id },
      data: { isVerified: false, adminNotes: reason },
    });
  }

  async getCommissionRules() {
    return this.prisma.commissionRule.findMany({
      orderBy: { priority: 'desc' },
      include: { provider: { select: { businessName: true } }, sport: true }
    });
  }

  async createCommissionRule(data: any) {
    return this.prisma.commissionRule.create({ data });
  }

  async deleteCommissionRule(id: string) {
    return this.prisma.commissionRule.delete({ where: { id } });
  }
}
