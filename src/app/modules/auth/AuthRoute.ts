import { Router } from "express";
import { authController } from "./AuthController";
import { authMiddleware } from "../../middlewares/auth";
import { validateRequest } from "../../middlewares/errorHandler";
import { loginSchema, registerSchema, updateProfileSchema } from "../../utils/validation";

const router = Router();
/**
 * @route   POST /api/auth/register
 * @desc    Register a new user
 * @body    { name, email, password }
 * @access  Public
 */

router.post('/register', validateRequest(registerSchema), authController.register);
/**
 * @route   POST /api/auth/login
 * @desc    Login user
 * @body    { email, password }
 * @access  Public
 */

router.post('/login', validateRequest(loginSchema), authController.login);
/**
 * @route   GET /api/auth/profile
 * @desc    Get logged-in user profile
 * @access  Private
 */

router.get('/profile', authMiddleware(), authController.getProfile);

/**
 * @route   PUT /api/auth/profile
 * @desc    Update logged-in user profile
 * @body    { name, phone, address, city, country, zipCode }
 * @access  Private
 */
router.put('/profile', authMiddleware(), validateRequest(updateProfileSchema), authController.updateProfile);

export default router;