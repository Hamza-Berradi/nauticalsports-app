import { Controller, Post, Body } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

interface ContactFormDto {
  name: string;
  email: string;
  subject?: string;
  message: string;
}

@ApiTags('contact')
@Controller('contact')
export class ContactController {
  @Post()
  @ApiOperation({ summary: 'Submit contact form' })
  submitContact(@Body() body: ContactFormDto) {
    // In production: integrate with email service or CRM
    // Store in database or send notification
    return {
      success: true,
      message: 'Thank you for your message. We will respond within 24 hours.',
    };
  }
}
