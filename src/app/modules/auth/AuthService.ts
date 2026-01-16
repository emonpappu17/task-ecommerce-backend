import bcrypt from 'bcryptjs';
import { IAuthPayload } from '../../interfaces';
import jwt from 'jsonwebtoken';
import { config } from '../../config/config';

export class AuthService {
    async hashPassword(password: string): Promise<string> {
        const salt = await bcrypt.genSalt(10);
        return bcrypt.hash(password, salt);
    }

    async comparePassword(
        password: string,
        hashedPassword: string
    ): Promise<boolean> {
        return bcrypt.compare(password, hashedPassword);
    }

    generateToken(payload: IAuthPayload): string {
        return jwt.sign(payload, config.jwt.secret as string, {
            expiresIn: config.jwt.expire,
        } as jwt.SignOptions);
    }

    verifyToken(token: string): IAuthPayload {
        try {
            return jwt.verify(token, config.jwt.secret) as IAuthPayload;
        } catch (error) {
            throw new Error('Invalid token');
        }
    }
}

export const authService = new AuthService();