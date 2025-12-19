import { Controller, Post, Body, UnauthorizedException } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('login')
  async login(@Body() req: { email: string; password: string }) {
    const user = await this.authService.validateUser(req.email, req.password);
    if (!user) throw new UnauthorizedException('Invalid email or password');
    return this.authService.login(user);
  }

  @Post('register')
  async register(
    @Body()
    body: {
      email: string;
      password: string;
      name?: string;
      role?: string;
      companyName?: string;
    },
  ) {
    return this.authService.register(body);
  }

  @Post('forgot-password')
  // eslint-disable-next-line @typescript-eslint/require-await
  async forgotPassword(@Body() _body: { email: string }) {
    // In production: integrate with email service (SendGrid, SES, etc.)
    // For now, return success to prevent email enumeration attacks
    return { message: 'If the email exists, a reset link has been sent.' };
  }
}
