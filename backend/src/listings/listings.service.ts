import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma, DifficultyLevel } from '../generated/client';

@Injectable()
export class ListingsService {
  constructor(private prisma: PrismaService) { }

  create(data: Prisma.ListingCreateInput) {
    return this.prisma.listing.create({ data });
  }

  async createWithProvider(userId: string, data: Prisma.ListingCreateInput) {
    const provider = await this.prisma.provider.findUnique({
      where: { userId },
    });

    if (!provider) {
      throw new Error('Provider profile not found');
    }

    if (!provider.isVerified) {
      throw new Error('Provider verification required to create listings');
    }

    // Strict Rule Check: Validate against Sport Rules
    if (!data.sport || !data.sport.connect || !data.sport.connect.id) {
      throw new Error('Listing must be connected to a sport');
    }
    const sport = await this.prisma.sport.findUnique({ where: { id: data.sport.connect.id } });
    if (!sport) throw new Error('Sport not found');

    // Check Allowed Levels
    if (sport.allowedLevels && sport.allowedLevels.length > 0) {
      if (!sport.allowedLevels.includes(data.difficultyLevel)) {
        throw new Error(`Difficulty level ${data.difficultyLevel} not allowed for sport ${sport.name}`);
      }
    }

    return this.prisma.listing.create({
      data: {
        ...data,
        provider: {
          connect: { id: provider.id },
        },
      },
    });
  }

  findAll(params?: {
    skip?: number;
    take?: number;
    sport?: string;
    minPrice?: number;
    maxPrice?: number;
    difficulty?: string;
    duration?: string;
    certification?: boolean;
  }) {
    const { skip, take, sport, minPrice, maxPrice, difficulty, duration, certification } =
      params || {};

    const where: Prisma.ListingWhereInput = {};
    const andConditions: Prisma.ListingWhereInput[] = [];

    if (sport) {
      andConditions.push({
        OR: [
          { sport: { name: { contains: sport, mode: 'insensitive' } } },
          { title: { contains: sport, mode: 'insensitive' } },
        ],
      });
    }

    if (minPrice !== undefined || maxPrice !== undefined) {
      where.price = {};
      if (minPrice !== undefined) where.price.gte = minPrice;
      if (maxPrice !== undefined) where.price.lte = maxPrice;
    }

    if (difficulty) {
      where.difficultyLevel = { equals: difficulty as DifficultyLevel };
    }

    if (duration) {
      // Logic adjusted for new schema if needed, assuming durationMinutes or keeping Duration as is?
      // PRD says "Duration". Schema has "durationMinutes".
      // Old code used 'duration' (Float?).
      if (duration === 'short') {
        where.durationMinutes = { lte: 240 }; // 4 hours
      } else if (duration === 'medium') {
        where.durationMinutes = { gt: 240, lte: 480 }; // 8 hours
      } else if (duration === 'long') {
        where.durationMinutes = { gt: 480 };
      }
    }

    if (certification) {
      andConditions.push({
        OR: [
          { title: { contains: 'certification', mode: 'insensitive' } },
          { title: { contains: 'course', mode: 'insensitive' } },
          { description: { contains: 'certification', mode: 'insensitive' } },
        ]
      });
    }

    if (andConditions.length > 0) {
      where.AND = andConditions;
    }

    return this.prisma.listing.findMany({
      skip,
      take,
      where,
      include: { sport: true, location: true, provider: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(idOrSlug: string) {
    const listing = await this.prisma.listing.findUnique({
      where: { id: idOrSlug },
      include: {
        sport: true,
        location: true,
        provider: true,
        reviews: true,
        availabilitySlots: {
          where: {
            startTime: { gte: new Date() },
          },
          orderBy: { startTime: 'asc' }
        }
      },
    });
    if (listing) return listing;

    // Try slug
    return this.prisma.listing.findUnique({
      where: { slug: idOrSlug },
      include: {
        sport: true,
        location: true,
        provider: true,
        reviews: true,
        availabilitySlots: {
          where: {
            startTime: { gte: new Date() }
          },
          orderBy: { startTime: 'asc' }
        }
      },
    });
  }

  update(id: string, data: Prisma.ListingUpdateInput) {
    return this.prisma.listing.update({
      where: { id },
      data,
    });
  }

  remove(id: string) {
    return this.prisma.listing.delete({ where: { id } });
  }
}
