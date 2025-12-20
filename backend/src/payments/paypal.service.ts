import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as paypal from '@paypal/checkout-server-sdk';

@Injectable()
export class PayPalService {
    private client: paypal.core.PayPalHttpClient;
    private readonly logger = new Logger(PayPalService.name);

    constructor(private configService: ConfigService) {
        const clientId = this.configService.get<string>('PAYPAL_CLIENT_ID');
        const clientSecret = this.configService.get<string>('PAYPAL_CLIENT_SECRET');
        const environment = this.configService.get<string>('NODE_ENV') === 'production'
            ? new paypal.core.LiveEnvironment(clientId, clientSecret)
            : new paypal.core.SandboxEnvironment(clientId, clientSecret);

        this.client = new paypal.core.PayPalHttpClient(environment);

        if (!clientId || !clientSecret) {
            this.logger.warn('PayPal credentials missing. Transactions will fail.');
        }
    }

    async createOrder(amount: number, currency: string = 'USD') {
        const request = new paypal.orders.OrdersCreateRequest();
        request.prefer("return=representation");
        request.requestBody({
            intent: 'CAPTURE',
            purchase_units: [{
                amount: {
                    currency_code: currency,
                    value: amount.toFixed(2)
                }
            }]
        });

        try {
            const response = await this.client.execute(request);
            return response.result;
        } catch (error) {
            this.logger.error('PayPal Create Order Failed', error);
            throw error;
        }
    }

    async captureOrder(orderId: string) {
        const request = new paypal.orders.OrdersCaptureRequest(orderId);
        request.requestBody({});

        try {
            const response = await this.client.execute(request);
            return response.result;
        } catch (error) {
            this.logger.error('PayPal Capture Order Failed', error);
            throw error;
        }
    }
}
