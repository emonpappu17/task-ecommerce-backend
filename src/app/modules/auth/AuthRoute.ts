import { Router } from "express";
import { authController } from "./AuthController";
import { authMiddleware } from "../../middlewares/auth";

const router = Router();
/**
 * @route   POST /api/auth/register
 * @desc    Register a new user
 * @body    { name, email, password }
 * @access  Public
 */

router.post('/register', authController.register);
/**
 * @route   POST /api/auth/login
 * @desc    Login user
 * @body    { email, password }
 * @access  Public
 */

router.post('/login', authController.login);
/**
 * @route   GET /api/auth/profile
 * @desc    Get logged-in user profile
 * @access  Private
 */

router.get('/profile', authMiddleware(), authController.getProfile);

export default router;