import express, { Express, Request, Response } from 'express';
import { config } from './app/config/config';
import cors from 'cors';
import { errorHandler } from './app/middlewares/errorHandler';
import authRoutes from './app/modules/auth/AuthRoute';

const app: Express = express();

// Security Middleware
// app.use(helmet());
app.use(cors({ origin: config.cors.origin }));

// Body Parser Middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// Health Check Route
app.get('/api/health', (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: 'API is running',
    timestamp: new Date().toISOString(),
  });
});

// API Routes
app.use('/api/auth', authRoutes)

// 404 Handler
app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
    path: req.originalUrl,
  });
});

app.use(errorHandler)


export default app;
