import Stripe from "stripe";
import { config } from "../../config/config";
import { Order } from "../order/OrderModel";

export class PaymentService {
    private stripe: Stripe;

    constructor() {
        this.stripe = new Stripe(config.stripe.secretKey, {
            apiVersion: '2023-08-16' as any,
        })
    }

    async createPaymentIntent(orderId: string): Promise<string> {
        const order = await Order.findById(orderId).populate('user');
        if (!order) {
            throw new Error('Order not found');
        }

        const paymentIntent = await this.stripe.paymentIntents.create({
            amount: Math.round(order.totalAmount * 100),
            currency: 'usd',
            metadata: {
                orderId: orderId,
                userId: (order.user as any)._id.toString(),
            }
        });

        await Order.findByIdAndUpdate(orderId, {
            paymentIntentId: paymentIntent.id,
            paymentStatus: 'processing',
        });

        return paymentIntent.client_secret || '';
    }
}

export const paymentService = new PaymentService();