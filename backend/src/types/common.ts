export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  error?: string | string[];
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  pages: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: PaginationMeta;
}

export interface QueryFilters {
  page?: number;
  limit?: number;
  search?: string;
  sortBy?: string;
  sortOrder?: "ASC" | "DESC";
}

import { Request } from "express";
import { User } from "../entities/User";

export interface AuthRequest extends Request {
  user?: User;
}
