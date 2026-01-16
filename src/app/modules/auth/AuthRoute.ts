import { Router } from "express";
import { authController } from "./AuthController";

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

export default router;