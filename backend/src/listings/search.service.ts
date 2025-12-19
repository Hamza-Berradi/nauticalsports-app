import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class SearchService {
  constructor(private prisma: PrismaService) { }

  async autocomplete(query: string) {
    if (!query || query.length < 2) return [];
    return this.prisma.listing.findMany({
      where: {
        OR: [
          { title: { contains: query, mode: 'insensitive' } },
          { location: { name: { contains: query, mode: 'insensitive' } } },
        ],
        status: 'PUBLISHED',
        provider: { isVerified: true },
      },
      take: 5,
      select: { id: true, title: true, slug: true, images: true },
    });
  }

  async getFacetedCounts() {
    // Group by Sport
    const sportCounts = await this.prisma.listing.groupBy({
      by: ['sportId'],
      _count: { id: true },
    });

    // Fetch sport names
    const sportIds = sportCounts.map((s) => s.sportId);
    const sports = await this.prisma.sport.findMany({
      where: { id: { in: sportIds } },
      select: { id: true, name: true },
    });

    // Map counts to sport names
    const sportsWithCounts = sports.map((sport) => {
      const count = sportCounts.find((s) => s.sportId === sport.id);
      return {
        sportId: sport.name,
        _count: count?._count || { id: 0 },
      };
    });

    const difficulty = await this.prisma.listing.groupBy({
      by: ['difficultyLevel'], // Updated to difficultyLevel enum
      _count: { id: true },
    });

    return { sports: sportsWithCounts, difficulty };
  }
}
