export interface IUser {
    _id?: string;
    name: string;
    email: string;
    password?: string;
    phone?: string;
    address?: string;
    city?: string;
    country?: string;
    zipCode?: string;
    stripeCustomerId?: string;
    role: 'user' | 'admin';
    isActive: boolean;
    createdAt?: Date;
    updatedAt?: Date;
}

export interface IProduct {
    _id?: string;
    name: string;
    description: string;
    price: number;
    image?: string;
    category: string;
    stock: number;
    sku?: string;
    stripePriceId?: string;
    isActive: boolean;
    createdAt?: Date;
    updatedAt?: Date;
}

export interface IAuthPayload {
    userId: string;
    email: string;
    role: string;
}

export interface IApiResponse<T> {
    success: boolean;
    message: string;
    data?: T;
    error?: string;
}