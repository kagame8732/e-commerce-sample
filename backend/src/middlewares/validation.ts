import { Request, Response, NextFunction } from "express";
import { validationResult } from "express-validator";
import { ResponseHelper } from "../utils/response";

export const validateRequest = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return ResponseHelper.badRequest(res, "Validation failed");
  }

  next();
};
