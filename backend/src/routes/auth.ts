import { Router } from "express";
import { AuthController } from "../controllers/authController";
import { authenticate } from "../middlewares/auth";
import { validateRequest } from "../utils/validation";
import {
  RegisterDto,
  LoginDto,
  ForgotPasswordDto,
  ResetPasswordDto,
} from "../dto/auth.dto";

const router = Router();

// Public routes
router.post("/register", validateRequest(RegisterDto), AuthController.register);
router.post("/login", validateRequest(LoginDto), AuthController.login);
router.post(
  "/forgot-password",
  validateRequest(ForgotPasswordDto),
  AuthController.forgotPassword
);
router.post(
  "/reset-password",
  validateRequest(ResetPasswordDto),
  AuthController.resetPassword
);

// Protected routes
router.get("/profile", authenticate, AuthController.getProfile);

export default router;
