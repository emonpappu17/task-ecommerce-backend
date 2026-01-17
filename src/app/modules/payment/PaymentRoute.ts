import express, { Router, Request, Response } from 'express';
import { paymentController } from './PaymentController';
import { authMiddleware } from '../../middlewares/auth';

const router = Router();

/**
 * @route   POST /api/payment/webhook
 * @desc    Handle Stripe webhook events
 * @access  Public (Webhook signature required)
 */
// router.post('/webhook', express.raw({ type: "application/json" }), paymentController.handleWebhook);


/**
 * @route   POST /api/payment/checkout
 * @desc    Create checkout session
 * @body    { items, userId }
 * @access  Public
 */
router.post('/checkout', authMiddleware(), paymentController.createCheckoutSession);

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
