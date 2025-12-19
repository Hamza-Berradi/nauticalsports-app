import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class ReviewsService {
  constructor(private prisma: PrismaService) { }

  create(data: Prisma.ReviewCreateInput) {
    return this.prisma.review.create({ data });
  }

  findAll() {
    return this.prisma.review.findMany();
  }

  findAllForUser(userId: string) {
    return this.prisma.review.findMany({
      where: { userId },
      include: { listing: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  reply(reviewId: string, replyComment: string) {
    return this.prisma.review.update({
      where: { id: reviewId },
      data: { providerReply: replyComment },
    });
  }
}
