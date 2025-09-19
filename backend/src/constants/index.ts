/**
 * Application constants
 */

// HTTP Status Codes
export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  INTERNAL_SERVER_ERROR: 500,
} as const;

// Pagination defaults
export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 10,
  MAX_LIMIT: 100,
} as const;

// File upload limits
export const FILE_UPLOAD = {
  MAX_FILE_SIZE: 5 * 1024 * 1024, // 5MB
  MAX_FILES: 5,
  ALLOWED_IMAGE_TYPES: ["image/jpeg", "image/png", "image/webp", "image/gif"],
} as const;

// JWT Configuration
export const JWT_CONFIG = {
  EXPIRES_IN: "1h",
  REFRESH_EXPIRES_IN: "7d",
} as const;

// Rate limiting
export const RATE_LIMIT = {
  WINDOW_MS: 15 * 60 * 1000, // 15 minutes
  MAX_REQUESTS: 100,
  MESSAGE: "Too many requests from this IP, please try again later.",
} as const;

// Database
export const DATABASE = {
  CONNECTION_TIMEOUT: 30000, // 30 seconds
  QUERY_TIMEOUT: 10000, // 10 seconds
} as const;

// Email templates
export const EMAIL_TEMPLATES = {
  ORDER_CONFIRMATION: "order-confirmation",
  PASSWORD_RESET: "password-reset",
  ADMIN_NOTIFICATION: "admin-notification",
} as const;

// Stripe
export const STRIPE = {
  CURRENCY: "usd",
  PAYMENT_METHOD_TYPES: ["card"],
} as const;

// Cloudinary
export const CLOUDINARY = {
  TRANSFORMATIONS: {
    THUMBNAIL: "w_300,h_300,c_fill",
    MEDIUM: "w_600,h_600,c_fill",
    LARGE: "w_1200,h_1200,c_fill",
  },
} as const;

// API Response messages
export const MESSAGES = {
  SUCCESS: "Success",
  CREATED: "Created successfully",
  UPDATED: "Updated successfully",
  DELETED: "Deleted successfully",
  NOT_FOUND: "Resource not found",
  UNAUTHORIZED: "Unauthorized",
  FORBIDDEN: "Forbidden",
  VALIDATION_ERROR: "Validation failed",
  INTERNAL_ERROR: "Internal server error",
} as const;
