import { model, Schema } from 'mongoose';
import { IProduct } from '../../interfaces';

const productSchema = new Schema<IProduct>(
    {
        name: {
            type: String,
            required: [true, 'Please provide a product name'],
            trim: true,
        },
        description: {
            type: String,
            required: [true, 'Please provide a product description'],
        },
        price: {
            type: Number,
            required: [true, 'Please provide a price'],
            min: 0,
        },
        image: {
            type: String,
        },
        category: {
            type: String,
            enum: ['electronics', 'clothing', 'books', 'food', 'other'],
            default: 'other',
        },
        stock: {
            type: Number,
            required: [true, 'Please provide stock quantity'],
            default: 0,
        },
        sku: {
            type: String,
            unique: true,
            sparse: true,
        },
        stripePriceId: {
            type: String,
        },
        isActive: {
            type: Boolean,
            default: true,
        },
    },
    {
        timestamps: true,
    }
);

export const Product = model('Product', productSchema);
