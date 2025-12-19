
import { Controller, Get, Post, Query, Body, BadRequestException } from '@nestjs/common';
import { ReferralsService } from './referrals.service';

@Controller('referrals')
export class ReferralsController {
  constructor(private readonly referralsService: ReferralsService) { }

  @Get('validate')
  async validate(@Query('code') code: string) {
    if (!code) throw new BadRequestException('Code required');
    const campaign = await this.referralsService.validateCode(code);
    if (!campaign) return { valid: false };
    return { valid: true, discount: 0 }; // Discount logic could be in Campaign
  }

  @Post('track')
  async track(@Body('code') code: string) {
    if (!code) return; // Silent fail
    return this.referralsService.trackVisit(code);
  }
}
