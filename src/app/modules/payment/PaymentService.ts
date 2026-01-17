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

    async verifyWebhookSignature(
        body: string,
        signature: string
    ): Promise<Stripe.Event> {
        return this.stripe.webhooks.constructEvent(
            body,
            signature,
            config.stripe.webhookSecret
        );
    }

    async handleWebhookEvent(
        event: Stripe.Event
    ): Promise<void> {
        switch (event.type) {
            case 'payment_intent.succeeded':
                await this.handlePaymentSucceeded(event.data.object as Stripe.PaymentIntent);
                break;
            case 'payment_intent.payment_failed':
                await this.handlePaymentFailed(event.data.object as Stripe.PaymentIntent);
                break;
            case 'checkout.session.completed':
                await this.handleCheckoutCompleted(event.data.object as Stripe.Checkout.Session);
                break;
            default:
                console.log(`Unhandled event type: ${event.type}`);
        }
    }

    private async handlePaymentSucceeded(
        paymentIntent: Stripe.PaymentIntent
    ): Promise<void> {
        const orderId = paymentIntent.metadata?.orderId;
        if (orderId) {
            await Order.findByIdAndUpdate(orderId, {
                paymentStatus: 'succeeded',
                status: 'paid',
            });
        }
    }

    private async handlePaymentFailed(
        paymentIntent: Stripe.PaymentIntent
    ): Promise<void> {
        const orderId = paymentIntent.metadata?.orderId;
        if (orderId) {
            await Order.findByIdAndUpdate(orderId, {
                paymentStatus: 'failed',
                status: 'failed',
            });
        }
    }

    private async handleCheckoutCompleted(
        session: Stripe.Checkout.Session
    ): Promise<void> {
        const userId = session.metadata?.userId;
        if (userId) {
            console.log(`Checkout completed for user: ${userId}`);
        }
    }


}

export const paymentService = new PaymentService();