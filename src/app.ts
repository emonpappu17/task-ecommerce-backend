import express, { Express, Request, Response } from 'express';
import { config } from './app/config/config';
import cors from 'cors';
import { errorHandler } from './app/middlewares/errorHandler';
import authRoutes from './app/modules/auth/AuthRoute';
import productRoutes from './app/modules/product/ProductRoute';
import orderRoutes from './app/modules/order/OrderRoute';
import paymentRoutes from './app/modules/payment/PaymentRoute';
import { paymentController } from './app/modules/payment/PaymentController';

const app: Express = express();

// Security Middleware
// app.use(helmet());
app.use(cors({ origin: config.cors.origin }));

/**
 * @route   POST /api/payment/webhook
 * @desc    Handle Stripe webhook events
 * @access  Public (Webhook signature required)
 */
app.use(
  '/api/payment/webhook',
  express.raw({ type: 'application/json' }),
  paymentController.handleWebhook
);


// Body Parser Middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// Health Check Route
app.get('/', (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: 'Welcome to ecommerce api',
    timestamp: new Date().toISOString(),
  });
});
app.get('/api/health', (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: 'API is running',
    timestamp: new Date().toISOString(),
  });
});

// API Routes
app.use('/api/auth', authRoutes)
app.use('/api/products', productRoutes)
app.use('/api/orders', orderRoutes)
app.use('/api/payment', paymentRoutes);

// 404 Handler
app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
    path: req.originalUrl,
  });
});

// Global error handler
app.use(errorHandler)


export default app;
