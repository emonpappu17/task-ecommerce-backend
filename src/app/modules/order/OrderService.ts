import { IOrder } from "../../interfaces";
import { AppError } from "../../utils/errors";
import { paymentService } from "../payment/PaymentService";
import { Product } from "../product/ProductModel";
import { Order } from "./OrderModel";

export class OrderService {
    async createOrder(
        userId: string,
        items: Array<{ productId: string; quantity: number }>
    ): Promise<IOrder> {
        if (!items || items.length === 0) {
            throw new AppError(400, 'Order must contain at least one item');
        }

        let totalAmount = 0;
        const orderItems = [];

        for (const item of items) {
            const product = await Product.findById(item.productId);
            if (!product) {
                throw new AppError(404, `Product ${item.productId} not found`);
            }

            if (product.stock < item.quantity) {
                throw new AppError(400,
                    `Insufficient stock for product: ${product.name}`
                );
            }

            totalAmount += product.price * item.quantity;
            orderItems.push({
                product: product._id,
                quantity: item.quantity,
                price: product.price,
            });

            await Product.findByIdAndUpdate(product._id, {
                stock: product.stock - item.quantity,
            });
        }

        const order = new Order({
            user: userId,
            items: orderItems,
            totalAmount,
        });

        await order.save();
        return (await order.populate('user items.product')).toObject() as IOrder;
    }

    async getOrderById(orderId: string): Promise<IOrder> {
        const order = await Order.findById(orderId).populate(
            'user items.product'
        );
        if (!order) {
            throw new AppError(404, 'Order not found');
        }
        return order.toObject() as IOrder;
    }

    async getUserOrders(userId: string): Promise<IOrder[]> {
        const orders = await Order.find({ user: userId }).populate(
            'items.product'
        );
        return orders.map((order) => order.toObject() as IOrder);
    }

    async getAllOrders(): Promise<IOrder[]> {
        const orders = await Order.find().populate('user items.product');
        return orders.map((order) => order.toObject() as IOrder);
    }

    async initiatePayment(orderId: string): Promise<string> {
        const order = await Order.findById(orderId);
        if (!order) {
            throw new AppError(404, 'Order not found');
        }

        if (order.paymentStatus !== 'pending') {
            throw new AppError(400, 'Order payment already processed');
        }

        const clientSecret = await paymentService.createPaymentIntent(orderId);
        return clientSecret;
    }

    async updateOrderStatus(
        orderId: string,
        status: string
    ): Promise<IOrder> {
        const order = await Order.findByIdAndUpdate(
            orderId,
            { status },
            { new: true }
        ).populate('user items.product');

        if (!order) {
            throw new AppError(404, 'Order not found');
        }

        return order.toObject() as IOrder;
    }

    async cancelOrder(orderId: string): Promise<IOrder> {
        const order = await Order.findById(orderId);
        if (!order) {
            throw new AppError(404, 'Order not found');
        }

        if (order.status === 'paid' || order.status === 'delivered') {
            throw new AppError(400, 'Cannot cancel a paid or delivered order');
        }

        order.status = 'cancelled';
        await order.save();

        // Restore stock
        for (const item of order.items) {
            const product = await Product.findById(item.product);
            if (product) {
                product.stock += item.quantity;
                await product.save();
            }
        }

        return (await order.populate('user items.product')).toObject() as IOrder;
    }
}

export const orderService = new OrderService;