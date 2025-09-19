import { Response } from "express";
import { ApiResponse, PaginatedResponse } from "../types/common";

export class ResponseHelper {
  static success<T>(
    res: Response,
    data: T,
    message: string = "Success",
    statusCode: number = 200
  ) {
    const response: ApiResponse<T> = {
      success: true,
      message,
      data,
    };
    return res.status(statusCode).json(response);
  }

  static error(
    res: Response,
    message: string,
    statusCode: number = 500,
    error?: any
  ) {
    const response: ApiResponse = {
      success: false,
      message,
      error: error?.message || error,
    };
    return res.status(statusCode).json(response);
  }

  static paginated<T>(
    res: Response,
    data: T[],
    pagination: { page: number; limit: number; total: number; pages: number },
    message: string = "Success"
  ) {
    const response: PaginatedResponse<T> = {
      data,
      pagination,
    };
    return res.json(response);
  }

  static created<T>(
    res: Response,
    data: T,
    message: string = "Created successfully"
  ) {
    return this.success(res, data, message, 201);
  }

  static notFound(res: Response, message: string = "Resource not found") {
    return this.error(res, message, 404);
  }

  static badRequest(res: Response, message: string = "Bad request") {
    return this.error(res, message, 400);
  }

  static unauthorized(res: Response, message: string = "Unauthorized") {
    return this.error(res, message, 401);
  }

  static forbidden(res: Response, message: string = "Forbidden") {
    return this.error(res, message, 403);
  }

  static conflict(res: Response, message: string = "Conflict") {
    return this.error(res, message, 409);
  }

  static internalError(
    res: Response,
    message: string = "Internal server error"
  ) {
    return this.error(res, message, 500);
  }
}
