import { Injectable, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '../generated/client';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit {
  async onModuleInit() {
    try {
      await this.$connect();
    } catch (e: any) {
      // allow app to boot for UI/UX inspection even if DB is unavailable
      console.warn('Prisma connection failed:', e?.message ?? e);
    }
  }
}
