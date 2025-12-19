import { Controller, Get, Post, UseGuards, Request, Body } from '@nestjs/common';
import { PartnersService } from './partners.service';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { UserRole } from '@prisma/client';

@Controller('partners')
@UseGuards(AuthGuard('jwt'), RolesGuard)
@Roles(UserRole.partner)
export class PartnersController {
  constructor(private readonly partnersService: PartnersService) {}

  @Get('dashboard')
  getDashboard(@Request() req) {
    return this.partnersService.getDashboard(req.user.id);
  }

  @Post('profile')
  createProfile(@Request() req, @Body() body: { companyName?: string; type: string; taxId?: string }) {
    return this.partnersService.createProfile(req.user.id, body);
  }

  @Post('code')
  generateCode(@Request() req) {
    return this.partnersService.createReferralCode(req.user.id);
  }
}
