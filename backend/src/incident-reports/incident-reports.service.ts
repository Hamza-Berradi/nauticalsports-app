
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class IncidentReportsService {
    constructor(private prisma: PrismaService) { }

    create(userId: string, data: Omit<Prisma.IncidentReportCreateInput, 'user'>) {
        // Force connect user if not present (usually controller handles this, but safety net)
        return this.prisma.incidentReport.create({
            data: {
                ...data,
                user: { connect: { id: userId } },
            } as Prisma.IncidentReportCreateInput,
        });
    }

    findAll() {
        return this.prisma.incidentReport.findMany({
            include: { user: true, booking: true },
            orderBy: { createdAt: 'desc' },
        });
    }

    findOne(id: string) {
        return this.prisma.incidentReport.findUnique({
            where: { id },
            include: { user: true, booking: true },
        });
    }
}
