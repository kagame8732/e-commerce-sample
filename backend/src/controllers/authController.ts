import { Request, Response, NextFunction } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import { AppDataSource } from "../config/database";
import { User, UserRole } from "../entities/User";
import { ResponseHelper } from "../utils/response";
import { EmailService } from "../services/email";
import {
  RegisterDto,
  LoginDto,
  ForgotPasswordDto,
  ResetPasswordDto,
} from "../dto/auth.dto";

export class AuthController {
  static async register(req: Request, res: Response, next: NextFunction) {
    try {
      const {
        name,
        email,
        password,
        role = UserRole.CUSTOMER,
      }: RegisterDto = req.body;

      const userRepository = AppDataSource.getRepository(User);

      // Check if user already exists
      const existingUser = await userRepository.findOne({ where: { email } });
      if (existingUser) {
        return ResponseHelper.conflict(
          res,
          "User already exists with this email"
        );
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(password, 12);

      // Create user
      const user = userRepository.create({
        name,
        email,
        password: hashedPassword,
        role,
      });

      await userRepository.save(user);

      // Generate JWT token
      const token = jwt.sign(
        { userId: user.id, email: user.email, role: user.role },
        process.env.JWT_SECRET!,
        { expiresIn: "7d" }
      );

      // Remove password from response
      const { password: _, ...userWithoutPassword } = user;

      return ResponseHelper.created(
        res,
        {
          user: userWithoutPassword,
          token,
        },
        "User registered successfully"
      );
    } catch (error) {
      next(error);
    }
  }

  static async login(req: Request, res: Response, next: NextFunction) {
    try {
      const { email, password }: LoginDto = req.body;

      const userRepository = AppDataSource.getRepository(User);

      // Find user
      const user = await userRepository.findOne({ where: { email } });
      if (!user) {
        return ResponseHelper.unauthorized(res, "Invalid credentials");
      }

      // Check password
      const isPasswordValid = await bcrypt.compare(password, user.password);
      if (!isPasswordValid) {
        return ResponseHelper.unauthorized(res, "Invalid credentials");
      }

      // Generate JWT token
      const token = jwt.sign(
        { userId: user.id, email: user.email, role: user.role },
        process.env.JWT_SECRET!,
        { expiresIn: "7d" }
      );

      // Remove password from response
      const { password: _, ...userWithoutPassword } = user;

      return ResponseHelper.success(
        res,
        {
          user: userWithoutPassword,
          token,
        },
        "Login successful"
      );
    } catch (error) {
      next(error);
    }
  }

  static async getProfile(req: Request, res: Response, next: NextFunction) {
    try {
      const user = (req as any).user;
      const { password, ...userWithoutPassword } = user;

      return ResponseHelper.success(res, { user: userWithoutPassword });
    } catch (error) {
      next(error);
    }
  }

  static async forgotPassword(req: Request, res: Response, next: NextFunction) {
    try {
      const { email }: ForgotPasswordDto = req.body;

      const userRepository = AppDataSource.getRepository(User);
      const user = await userRepository.findOne({ where: { email } });

      if (!user) {
        return ResponseHelper.notFound(res, "User not found");
      }

      // Generate reset token
      const resetToken = crypto.randomBytes(32).toString("hex");
      const resetTokenExpiry = new Date(Date.now() + 3600000); // 1 hour

      user.resetPasswordToken = resetToken;
      user.resetPasswordExpires = resetTokenExpiry;

      await userRepository.save(user);

      // Send reset email
      await EmailService.sendPasswordReset(email, resetToken);

      return ResponseHelper.success(res, null, "Password reset email sent");
    } catch (error) {
      next(error);
    }
  }

  static async resetPassword(req: Request, res: Response, next: NextFunction) {
    try {
      const { token, newPassword }: ResetPasswordDto = req.body;

      const userRepository = AppDataSource.getRepository(User);
      const user = await userRepository.findOne({
        where: {
          resetPasswordToken: token,
        },
      });

      if (
        !user ||
        !user.resetPasswordExpires ||
        user.resetPasswordExpires < new Date()
      ) {
        return ResponseHelper.badRequest(res, "Invalid or expired reset token");
      }

      // Hash new password
      const hashedPassword = await bcrypt.hash(newPassword, 12);

      user.password = hashedPassword;
      user.resetPasswordToken = null;
      user.resetPasswordExpires = null;

      await userRepository.save(user);

      return ResponseHelper.success(res, null, "Password reset successfully");
    } catch (error) {
      next(error);
    }
  }
}
