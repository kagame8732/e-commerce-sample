import { Request, Response, NextFunction } from "express";
import { AppError } from "../types/errors";
import { ResponseHelper } from "../utils/response";
import logger from "../utils/logger";
import { config } from "../config";

/**
 * Global error handling middleware
 */
export const errorHandler = (
  error: AppError | Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  // Log error details
  logger.error("Error occurred:", {
    error: error.message,
    stack: error.stack,
    path: req.path,
    method: req.method,
    body: req.body,
    query: req.query,
    params: req.params,
    userAgent: req.get("User-Agent"),
    ip: req.ip,
  });

  // Handle specific error types
  if (error.name === "ValidationError") {
    return ResponseHelper.badRequest(res, error.message);
  }

  if (error.name === "CastError") {
    return ResponseHelper.badRequest(res, "Invalid ID format");
  }

  if (error.name === "JsonWebTokenError") {
    return ResponseHelper.unauthorized(res, "Invalid token");
  }

  if (error.name === "TokenExpiredError") {
    return ResponseHelper.unauthorized(res, "Token expired");
  }

  if (error.name === "MulterError") {
    if (error.message.includes("File too large")) {
      return ResponseHelper.badRequest(res, "File too large");
    }
    return ResponseHelper.badRequest(res, "File upload error");
  }

  if (error.name === "QueryFailedError") {
    return ResponseHelper.badRequest(res, "Database query failed");
  }

  if (error.name === "EntityNotFoundError") {
    return ResponseHelper.notFound(res, "Resource not found");
  }

  // Handle custom AppError
  if (error instanceof AppError) {
    return ResponseHelper.error(res, error.message, error.statusCode);
  }

  // Default error - hide details in production
  const message =
    config.nodeEnv === "production" ? "Something went wrong" : error.message;

  return ResponseHelper.internalError(res, message);
};

/**
 * 404 handler for unmatched routes
 */
export const notFoundHandler = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  logger.warn("Route not found:", {
    path: req.originalUrl,
    method: req.method,
    ip: req.ip,
  });

  return ResponseHelper.notFound(res, `Route ${req.originalUrl} not found`);
};

/**
 * Async error wrapper for route handlers
 */
export const asyncHandler = (fn: Function) => {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};
