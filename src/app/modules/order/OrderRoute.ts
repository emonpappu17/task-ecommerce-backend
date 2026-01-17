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

export default router;