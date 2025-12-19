import { Controller, Get, Put, Post, Delete, Param, Body, UseGuards } from '@nestjs/common';
import { AdminService } from './admin.service';
import { AuthGuard } from '@nestjs/passport';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';
import { UserRole } from '@prisma/client';

@Controller('admin')
@UseGuards(AuthGuard('jwt'), RolesGuard)
@Roles(UserRole.admin)
export class AdminController {
  constructor(private readonly adminService: AdminService) { }

  @Get('providers/pending')
  getPendingProviders() {
    return this.adminService.getPendingProviders();
  }

  @Put('providers/:id/approve')
  approveProvider(@Param('id') id: string) {
    return this.adminService.approveProvider(id);
  }

  @Put('providers/:id/reject')
  rejectProvider(@Param('id') id: string, @Body() body: { reason: string }) {
    return this.adminService.rejectProvider(id, body.reason);
  }

  @Get('commission-rules')
  getCommissionRules() {
    return this.adminService.getCommissionRules();
  }

  @Post('commission-rules')
  createCommissionRule(@Body() body: any) {
    return this.adminService.createCommissionRule(body);
  }

  @Delete('commission-rules/:id')
  deleteCommissionRule(@Param('id') id: string) {
    return this.adminService.deleteCommissionRule(id);
  }
}
