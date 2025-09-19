import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { AppDataSource } from "../config/database";
import { User, UserRole } from "../entities/User";
import { ResponseHelper } from "../utils/response";

interface AuthRequest extends Request {
  user?: User;
}

export const authenticate = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const token = req.header("Authorization")?.replace("Bearer ", "");

    if (!token) {
      return ResponseHelper.unauthorized(
        res,
        "Access denied. No token provided."
      );
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as {
      userId: string;
    };
    const userRepository = AppDataSource.getRepository(User);
    const user = await userRepository.findOne({
      where: { id: decoded.userId },
    });

    if (!user) {
      return ResponseHelper.unauthorized(res, "Invalid token.");
    }

    req.user = user;
    next();
  } catch (error) {
    return ResponseHelper.unauthorized(res, "Invalid token.");
  }
};

export const authorize = (roles: UserRole[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      return ResponseHelper.unauthorized(res, "Access denied. No user found.");
    }

    if (!roles.includes(req.user.role)) {
      return ResponseHelper.forbidden(
        res,
        "Access denied. Insufficient permissions."
      );
    }

    next();
  };
};
