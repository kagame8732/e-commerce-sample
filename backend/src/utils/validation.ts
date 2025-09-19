import { Request, Response, NextFunction } from "express";
import {
  validate,
  ValidationError as ClassValidationError,
} from "class-validator";
import { plainToClass, ClassConstructor } from "class-transformer";
import { ValidationError } from "../types/errors";
import logger from "./logger";

/**
 * Generic validation middleware factory
 */
export const createValidationMiddleware = <T extends object>(
  dtoClass: ClassConstructor<T>,
  property: "body" | "query" | "params" = "body"
) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = req[property];
      const dtoObject = plainToClass(dtoClass, data);
      const errors = await validate(dtoObject);

      if (errors.length > 0) {
        const errorMessages = extractValidationErrors(errors);
        throw new ValidationError(
          `${property} validation failed: ${errorMessages.join(", ")}`
        );
      }

      // Replace the original data with the validated DTO object
      (req as any)[property] = dtoObject;
      next();
    } catch (error) {
      logger.error("Validation error:", {
        error: error instanceof Error ? error.message : error,
        property,
        data: req[property],
      });
      next(error);
    }
  };
};

/**
 * Extract validation error messages from class-validator errors
 */
const extractValidationErrors = (errors: ClassValidationError[]): string[] => {
  const errorMessages: string[] = [];

  const extractErrors = (error: ClassValidationError) => {
    if (error.constraints) {
      errorMessages.push(...Object.values(error.constraints));
    }
    if (error.children && error.children.length > 0) {
      error.children.forEach(extractErrors);
    }
  };

  errors.forEach(extractErrors);
  return errorMessages;
};

/**
 * Convenience functions for common validation scenarios
 */
export const validateRequest = <T extends object>(
  dtoClass: ClassConstructor<T>
) => createValidationMiddleware(dtoClass, "body");

export const validateQuery = <T extends object>(
  dtoClass: ClassConstructor<T>
) => createValidationMiddleware(dtoClass, "query");

export const validateParams = <T extends object>(
  dtoClass: ClassConstructor<T>
) => createValidationMiddleware(dtoClass, "params");

/**
 * Custom validation for UUID parameters
 */
export const validateUUID = (paramName: string = "id") => {
  return (req: Request, res: Response, next: NextFunction) => {
    const uuid = req.params[paramName];
    const uuidRegex =
      /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

    if (!uuid || !uuidRegex.test(uuid)) {
      throw new ValidationError(`Invalid ${paramName} format. Expected UUID.`);
    }

    next();
  };
};

/**
 * Pagination validation
 */
export const validatePagination = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const page = parseInt(req.query.page as string) || 1;
  const limit = parseInt(req.query.limit as string) || 10;

  if (page < 1) {
    throw new ValidationError("Page must be greater than 0");
  }

  if (limit < 1 || limit > 100) {
    throw new ValidationError("Limit must be between 1 and 100");
  }

  req.query.page = page.toString();
  req.query.limit = limit.toString();

  next();
};
