import Stripe from "stripe";
import { config } from "../../config/config";
import { Order } from "../order/OrderModel";
import { User } from "../user/UserModel";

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

    async createCheckoutSession(items: any[], userId: string): Promise<string> {
        const user = await User.findById(userId);
        if (!user) {
            throw new Error('User not found');
        }

        const lineItems = items.map((item) => ({
            price_data: {
                currency: 'usd',
                product_data: {
                    name: item.name,
                    images: [item.image],
                },
                unit_amount: Math.round(item.price * 100),
            },
            quantity: item.quantity,
        }));

        const session = await this.stripe.checkout.sessions.create({
            customer_email: user.email,
            line_items: lineItems,
            mode: 'payment',
            success_url: 'http://localhost:3000/order/success?session_id={CHECKOUT_SESSION_ID}',
            cancel_url: 'http://localhost:3000/order/cancel',
            metadata: {
                userId: userId,
            },
        });

        return session.url || '';
    }
}

export const paymentService = new PaymentService();