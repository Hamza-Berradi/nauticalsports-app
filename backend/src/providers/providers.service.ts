import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { DocumentType } from '@prisma/client';

@Injectable()
export class ProvidersService {
  constructor(private prisma: PrismaService) {}

  async approve(id: string) {
    const profile = await this.prisma.provider.findUnique({
      where: { userId: id },
    });
    if (profile) {
      return this.prisma.provider.update({
        where: { id: profile.id },
        data: { isVerified: true, verificationLevel: 'verified' },
      });
    }
    return this.prisma.provider.update({
      where: { id },
      data: { isVerified: true, verificationLevel: 'verified' },
    });
  }

  async getProfile(userId: string) {
    return this.prisma.provider.findUnique({
      where: { userId },
      include: { instructors: true, documents: true },
    });
  }

  async createProfile(userId: string, data: { businessName: string; bio?: string }) {
    // Check if exists
    const existing = await this.prisma.provider.findUnique({ where: { userId } });
    if (existing) throw new Error('Profile already exists');

    return this.prisma.provider.create({
      data: {
        userId,
        businessName: data.businessName,
        bio: data.bio,
        onboardingStep: 1,
      },
    });
  }

  async createInstructor(userId: string, data: any) {
    const profile = await this.prisma.provider.findUnique({ where: { userId } });
    if (!profile) throw new Error('Provider profile not found');

    return this.prisma.instructor.create({
      data: {
        ...data,
        providerId: profile.id,
      },
    });
  }

  async getInstructors(userId: string) {
    const profile = await this.prisma.provider.findUnique({ where: { userId } });
    if (!profile) return [];
    return this.prisma.instructor.findMany({ where: { providerId: profile.id } });
  }

  async uploadDocument(userId: string, type: DocumentType, url: string) {
    const profile = await this.prisma.provider.findUnique({ where: { userId } });
    if (!profile) throw new Error('Provider profile not found');

    return this.prisma.document.create({
      data: {
        type,
        url,
        providerId: profile.id,
      },
    });
  }

  async updateOnboardingStep(userId: string, step: number) {
    return this.prisma.provider.update({
      where: { userId },
      data: { onboardingStep: step },
    });
  }
}
