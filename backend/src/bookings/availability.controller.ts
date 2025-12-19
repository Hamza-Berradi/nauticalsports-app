
import { Controller, Post, Body, Delete, Param, UseGuards, Request, Get, Query } from '@nestjs/common';
import { AvailabilityService } from './availability.service';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { UserRole } from '@prisma/client';

@Controller('availability')
@UseGuards(AuthGuard('jwt'), RolesGuard)
export class AvailabilityController {
    constructor(private readonly availabilityService: AvailabilityService) { }

    @Post('slots')
    @Roles(UserRole.provider, UserRole.admin)
    async createSlot(@Request() req, @Body() body: any) { // Body should have listingId, startTime, endTime, capacity
        // TODO: Validate that listing belongs to provider (req.user.id)
        // Service.addSlots logic usually takes listingId.
        return this.availabilityService.addSlots(body.listingId, [{
            start: new Date(body.startTime),
            end: new Date(body.endTime),
            capacity: body.capacity
        }]);
    }

    @Delete('slots/:id')
    @Roles(UserRole.provider, UserRole.admin)
    async removeSlot(@Request() req, @Param('id') id: string) {
        // TODO: Verify ownership
        // For MVP just calling service
        // Service remove logic missing?
        // AvailabilityService typically has checkAvailability or addSlots.
        // Need to check if remove is implemented in service.
        return { message: 'Slot removal logic to be implemented in service' };
    }
}
