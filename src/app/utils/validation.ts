import { z } from 'zod';

// Auth Schemas
export const registerSchema = z.object({
    name: z.string().min(2, 'Name must be at least 2 characters').max(100),
    email: z.string().email('Invalid email address'),
    password: z.string().min(6, 'Password must be at least 6 characters').max(128),
});


export const loginSchema = z.object({
    email: z.string().email('Invalid email address'),
    password: z.string().min(1, 'Password is required'),
});

export const updateProfileSchema = z.object({
    name: z.string().min(2, 'Name must be at least 2 characters').optional(),
    phone: z.string().optional(),
    address: z.string().optional(),
    city: z.string().optional(),
    country: z.string().optional(),
    zipCode: z.string().optional(),
});

// Product Schemas
export const createProductSchema = z.object({
    name: z.string().min(2, 'Product name is required').max(200),
    description: z.string().min(10, 'Description must be at least 10 characters').max(2000),
    price: z.number().positive('Price must be positive').min(0.01, 'Price must be at least 0.01'),
    category: z.enum(['electronics', 'clothing', 'books', 'food', 'other']),
    stock: z.number().int('Stock must be an integer').nonnegative('Stock cannot be negative'),
    sku: z.string().optional(),
    image: z.string().url('Invalid image URL').optional(),
});

export const updateProductSchema = createProductSchema.partial();

// Order Schemas
export const createOrderSchema = z.object({
    items: z.array(
        z.object({
            productId: z.string().min(1, 'Product ID is required'),
            quantity: z.number().int('Quantity must be an integer').positive('Quantity must be positive'),
        })
    ).min(1, 'Order must contain at least one item'),
});

export const updateOrderStatusSchema = z.object({
    status: z.enum(['pending', 'paid', 'failed', 'cancelled', 'delivered']),
});

export const initiatePaymentSchema = z.object({
    orderId: z.string().min(1, 'Order ID is required'),
});


// Payment Schemas
export const checkoutSchema = z.object({
    // userId: z.string().min(1, 'User ID is required'),
    items: z.array(
        z.object({
            name: z.string().min(1, 'Item name is required'),
            price: z.number().positive('Price must be positive'),
            quantity: z.number().int('Quantity must be an integer').positive('Quantity must be positive'),
            image: z.string().optional(),
        })
    ).min(1, 'Cart must contain at least one item'),
});