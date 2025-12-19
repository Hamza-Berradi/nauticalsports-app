import { Controller, Put, Post, Get, Patch, Param, Body, UseGuards, Request } from '@nestjs/common';
import { ProvidersService } from './providers.service';
import { AuthGuard } from '@nestjs/passport';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';
import { UserRole, DocumentType } from '@prisma/client';

@Controller('providers')
export class ProvidersController {
  constructor(private readonly providersService: ProvidersService) {}

  @Put(':id/approve')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(UserRole.admin)
  approve(@Param('id') id: string) {
    return this.providersService.approve(id);
  }

  @Get('profile')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(UserRole.provider)
  getProfile(@Request() req) {
    return this.providersService.getProfile(req.user.id);
  }

  @Post('profile')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(UserRole.provider)
  createProfile(@Request() req, @Body() body: { businessName: string; bio?: string }) {
    return this.providersService.createProfile(req.user.id, body);
  }

  @Post('instructors')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(UserRole.provider)
  createInstructor(@Request() req, @Body() data: any) {
    return this.providersService.createInstructor(req.user.id, data);
  }

  @Get('instructors')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(UserRole.provider)
  getInstructors(@Request() req) {
    return this.providersService.getInstructors(req.user.id);
  }

  @Post('documents')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(UserRole.provider)
  uploadDocument(@Request() req, @Body() body: { type: DocumentType; url: string }) {
    return this.providersService.uploadDocument(req.user.id, body.type, body.url);
  }

  @Patch('onboarding')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(UserRole.provider)
  updateOnboarding(@Request() req, @Body() body: { step: number }) {
    return this.providersService.updateOnboardingStep(req.user.id, body.step);
  }
}
