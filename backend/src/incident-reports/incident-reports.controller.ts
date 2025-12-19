
import { Controller, Get, Post, Body, Param, UseGuards, Request } from '@nestjs/common';
import { IncidentReportsService } from './incident-reports.service';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { UserRole } from '@prisma/client';

@Controller('incident-reports')
@UseGuards(AuthGuard('jwt'), RolesGuard)
export class IncidentReportsController {
    constructor(private readonly incidentReportsService: IncidentReportsService) { }

    @Post()
    create(@Request() req, @Body() body: any) {
        // Body should contain description, severity, optional bookingId
        return this.incidentReportsService.create(req.user.id, {
            description: body.description,
            severity: body.severity || 'LOW',
            booking: body.bookingId ? { connect: { id: body.bookingId } } : undefined,
        });
    }

    @Get()
    @Roles(UserRole.admin)
    findAll() {
        return this.incidentReportsService.findAll();
    }

    @Get(':id')
    @Roles(UserRole.admin)
    findOne(@Param('id') id: string) {
        return this.incidentReportsService.findOne(id);
    }
}
