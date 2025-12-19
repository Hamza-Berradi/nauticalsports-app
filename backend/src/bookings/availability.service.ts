import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AvailabilityService {
  constructor(private prisma: PrismaService) { }

  async generateSlots(
    listingId: string,
    startTime: Date,
    endTime: Date,
    capacity: number,
    instructorId?: string,
  ) {
    return this.prisma.availabilitySlot.create({
      data: {
        startTime,
        endTime,
        totalCapacity: capacity,
        remainingCapacity: capacity,
        listingId,
        instructorId,
      },
    });
  }

  async addSlots(listingId: string, slots: { start: Date; end: Date; capacity: number }[]) {
    const created: any[] = [];
    for (const slot of slots) {
      created.push(await this.generateSlots(listingId, slot.start, slot.end, slot.capacity));
    }
    return created;
  }

  async checkAvailability(slotId: string, requestedSeats: number): Promise<boolean> {
    const slot = await this.prisma.availabilitySlot.findUnique({
      where: { id: slotId },
    });

    if (!slot) return false;

    return slot.remainingCapacity >= requestedSeats;
  }

  async reserveSlot(slotId: string, seats: number) {
    return this.prisma.availabilitySlot.update({
      where: { id: slotId },
      data: {
        remainingCapacity: { decrement: seats },
      },
    });
  }

  async releaseSlot(slotId: string, seats: number) {
    return this.prisma.availabilitySlot.update({
      where: { id: slotId },
      data: {
        remainingCapacity: { increment: seats },
      },
    });
  }
}
