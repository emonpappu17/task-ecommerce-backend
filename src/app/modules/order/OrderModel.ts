import { model, Schema } from "mongoose";
import { IOrder } from "../../interfaces";

const orderSchema = new Schema<IOrder>(
    {
        user: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        items: [
            {
                product: {
                    type: Schema.Types.ObjectId,
                    ref: 'Product',
                    required: true,
                },
                quantity: {
                    type: Number,
                    required: true,
                    min: 1,
                },
                price: {
                    type: Number,
                    required: true,
                },
            },
        ],
        totalAmount: {
            type: Number,
            required: true,
        },
        status: {
            type: String,
            enum: ['pending', 'paid', 'failed', 'cancelled', 'delivered'],
            default: 'pending',
        },
        paymentIntentId: {
            type: String,
        },
        paymentMethod: {
            type: String,
            enum: ['stripe', 'other'],
            default: 'stripe',
        },
        paymentStatus: {
            type: String,
            enum: ['pending', 'processing', 'succeeded', 'failed'],
            default: 'pending',
        },
        shippingAddress: {
            address: String,
            city: String,
            country: String,
            zipCode: String,
        },
        notes: {
            type: String,
        },
    },
    {
        timestamps: true,
    }
);

export const Order = model('Order', orderSchema);
