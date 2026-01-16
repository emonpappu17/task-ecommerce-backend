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