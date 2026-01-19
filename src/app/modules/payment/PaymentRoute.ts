import express, { Router, Request, Response } from 'express';
import { paymentController } from './PaymentController';
import { authMiddleware } from '../../middlewares/auth';
import { checkoutSchema } from '../../utils/validation';
import { validateRequest } from '../../middlewares/errorHandler';

const router = Router();

/**
 * @route   POST /api/payment/checkout
 * @desc    Create checkout session
 * @body    { items, userId }
 * @access  Public
 */
router.post(
    '/checkout',
    authMiddleware(),
    validateRequest(checkoutSchema),
    paymentController.createCheckoutSession
);

/**
 * @route   GET /api/payment/health
 * @desc    Health check for payment service
 * @access  Public
 */
router.get('/health', (req: Request, res: Response) => {
    res.status(200).json({
        success: true,
        message: 'Payment service is running',
    });
});

export default router;
