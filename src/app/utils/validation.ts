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