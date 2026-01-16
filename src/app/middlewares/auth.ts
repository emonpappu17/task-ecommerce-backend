import { Request, Response, NextFunction } from 'express';
import { AppError } from '../utils/errors';
import { authService } from '../modules/auth/AuthService';
export interface AuthRequest extends Request {
    user?: {
        userId: string;
        email: string;
        role: string;
    }
}

export const authMiddleware = (...roles: string[]) => {
    return (req: AuthRequest,
        res: Response,
        next: NextFunction): void => {
        try {
            const token = req.headers.authorization?.split(' ')[1];

            if (!token) {
                throw new AppError(401, 'No token provided');
            }

            const decoded = authService.verifyToken(token);
            req.user = decoded;
            next();
        } catch (error) {
            next(new AppError(401, 'Invalid or expired token'));
        }
    }
}