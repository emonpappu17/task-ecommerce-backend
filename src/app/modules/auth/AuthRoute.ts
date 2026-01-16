import { Router } from "express";
import { authController } from "./AuthController";

const router = Router();

router.post('/register', authController.register);

export default router;