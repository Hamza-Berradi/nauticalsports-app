import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class LocationsService {
  constructor(private prisma: PrismaService) { }

  findAll() {
    return this.prisma.location.findMany({ include: { listings: true } });
  }

  async findOne(id: string) {
    const loc = await this.prisma.location.findFirst({
      where: { OR: [{ id }, { slug: { equals: id, mode: 'insensitive' } }, { name: { equals: id, mode: 'insensitive' } }] },
      include: { listings: true },
    });

    if (loc) {
      // Mock Weather Data
      const weather = {
        temp: 22 + Math.floor(Math.random() * 5),
        wind: 15 + Math.floor(Math.random() * 10),
        condition: ['Sunny', 'Windy', 'Perfect'][Math.floor(Math.random() * 3)],
      };
      return { ...loc, weather };
    }
    return null;
  }
}
