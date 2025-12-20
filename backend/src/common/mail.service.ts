import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';

@Injectable()
export class MailService {
    private transporter: nodemailer.Transporter;
    private readonly logger = new Logger(MailService.name);

    constructor(private configService: ConfigService) {
        // Check if SMTP details are provided, otherwise use a mock transport
        const host = this.configService.get<string>('SMTP_HOST');
        const user = this.configService.get<string>('SMTP_USER');
        const pass = this.configService.get<string>('SMTP_PASS');

        if (host && user && pass) {
            this.transporter = nodemailer.createTransport({
                host,
                port: Number(this.configService.get<string>('SMTP_PORT')) || 587,
                secure: false, // true for 465, false for other ports
                auth: {
                    user,
                    pass,
                },
            });
            this.logger.log('MailService initialized with SMTP transport');
        } else {
            this.logger.warn('SMTP credentials missing. MailService using MOCK transport (logs only).');
            this.transporter = nodemailer.createTransport({
                jsonTransport: true,
            });
        }
    }

    async sendConfirmationEmail(to: string, bookingShortId: string, listingTitle: string) {
        const from = this.configService.get<string>('SMTP_FROM') || '"NauticalSports" <noreply@nauticalsports.ma>';

        try {
            const info = await this.transporter.sendMail({
                from,
                to,
                subject: `Booking Confirmation - ${bookingShortId}`,
                text: `Your booking for ${listingTitle} has been confirmed. Booking ID: ${bookingShortId}. Thank you for choosing NauticalSports!`,
                html: `
          <h1>Booking Confirmed!</h1>
          <p>Your booking for <strong>${listingTitle}</strong> has been confirmed.</p>
          <p><strong>Booking ID:</strong> ${bookingShortId}</p>
          <p>Thank you for choosing NauticalSports!</p>
        `,
            });

            this.logger.log(`Email sent: ${info.messageId} (Mock: ${!this.configService.get('SMTP_HOST')})`);
            return info;
        } catch (error) {
            this.logger.error(`Failed to send email to ${to}`, error.stack);
            // Don't throw, just log. Email failure shouldn't rollback booking transaction if used outside tx.
        }
    }
}
