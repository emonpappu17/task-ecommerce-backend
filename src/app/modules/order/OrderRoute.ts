import { Router } from "express";
import { authMiddleware } from "../../middlewares/auth";
import { orderController } from "./OrderController";

const router = Router();

/**
 * @route   POST /api/orders
 * @desc    Create a new order
 * @body    { items: [{ productId, quantity }] }
 * @access  Private
 */
router.post('/', authMiddleware('user'), orderController.create);

/**
 * @route   GET /api/orders/:id
 * @desc    Get order by ID
 * @access  Private
 */
router.get('/:id', authMiddleware(), orderController.getById);

/**
 * @route   GET /api/orders/user/my-orders
 * @desc    Get logged-in user's orders
 * @access  Private
 */
router.get('/user/my-orders', authMiddleware(), orderController.getUserOrders);


/**
 * @route   GET /api/orders
 * @desc    Get all orders (admin only)
 * @access  Private (Admin)
 */
router.get('/', authMiddleware('user', 'admin'), orderController.getAll);

/**
 * @route   POST /api/orders/payment/initiate
 * @desc    Initiate payment for an order
 * @body    { orderId }
 * @access  Private
 */
router.post(
    '/payment/initiate',
    authMiddleware(),
    orderController.initiatePayment
);

/**
 * @route   PUT /api/orders/:id/status
 * @desc    Update order status
 * @body    { status }
 * @access  Private (Admin)
 */
router.put(
    '/:id/status',
    authMiddleware('user', 'admin'),
    orderController.updateStatus
);

/**
 * @route   PUT /api/orders/:id/cancel
 * @desc    Cancel order
 * @access  Private
 */
router.put('/:id/cancel', authMiddleware(), orderController.cancel);

export default router;