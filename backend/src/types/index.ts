import { Request } from "express";
import { User } from "../entities/User";

// Re-export all types from individual files
export * from "./common";
export * from "./errors";

// Extended Request interface with user
export interface AuthRequest extends Request {
  user?: User;
}

// JWT Payload
export interface JWTPayload {
  userId: string;
  email: string;
  role: string;
  iat?: number;
  exp?: number;
}

// Database query options
export interface QueryOptions {
  page?: number;
  limit?: number;
  search?: string;
  sortBy?: string;
  sortOrder?: "ASC" | "DESC";
  filters?: Record<string, any>;
}

// Service response types
export interface ServiceResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

// Pagination metadata
export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  pages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

// Paginated response
export interface PaginatedResponse<T> {
  data: T[];
  pagination: PaginationMeta;
}

// File upload types
export interface UploadedFile {
  fieldname: string;
  originalname: string;
  encoding: string;
  mimetype: string;
  size: number;
  buffer: Buffer;
}

// Cloudinary image data
export interface CloudinaryImage {
  publicId: string;
  secureUrl: string;
  width?: number;
  height?: number;
  format?: string;
}

// Order status
export type OrderStatus =
  | "pending"
  | "confirmed"
  | "shipped"
  | "delivered"
  | "cancelled";

// Payment status
export type PaymentStatus = "pending" | "completed" | "failed" | "refunded";

// User role
export type UserRole = "admin" | "customer";

// Environment
export type Environment = "development" | "production" | "test";
