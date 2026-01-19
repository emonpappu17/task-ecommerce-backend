import { Request, Response, NextFunction } from 'express';
import { ZodSchema, ZodError } from 'zod';
import { AppError } from '../utils/errors';

export const errorHandler = (error: Error | AppError,
    req: Request,
    res: Response,
    next: NextFunction): void => {
    console.log('Error==>', error);

    if (error instanceof AppError) {
        res.status(error.statusCode).json({
            success: false,
            message: error.message,
            error: error.message,
        })
    }

    res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: error.message || 'Unknown error',
    });
}

export const asyncHandler = (fn: Function) => (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
}


export const validateRequest =
    (schema: ZodSchema) =>
        (req: Request, res: Response, next: NextFunction): void => {
            try {
                const validated = schema.parse(req.body);
                req.body = validated;
                next();
            } catch (error) {
                if (error instanceof ZodError) {
                    const messages = error.errors
                        .map((err) => `${err.path.join('.')}: ${err.message}`)
                        .join('; ');
                    next(new AppError(400, messages));
                } else {
                    next(error);
                }
            }
        };