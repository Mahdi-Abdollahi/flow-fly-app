/**
 * Error codes for different types of errors
 */
export enum ErrorCode {
  // Network errors
  NETWORK_ERROR = "NETWORK_ERROR",
  TIMEOUT_ERROR = "TIMEOUT_ERROR",
  CONNECTION_REFUSED = "CONNECTION_REFUSED",

  // API errors
  API_ERROR = "API_ERROR",
  UNAUTHORIZED = "UNAUTHORIZED",
  FORBIDDEN = "FORBIDDEN",
  NOT_FOUND = "NOT_FOUND",
  BAD_REQUEST = "BAD_REQUEST",
  VALIDATION_ERROR = "VALIDATION_ERROR",
  SERVER_ERROR = "SERVER_ERROR",
  SERVICE_UNAVAILABLE = "SERVICE_UNAVAILABLE",
  RATE_LIMIT_EXCEEDED = "RATE_LIMIT_EXCEEDED",

  // Client errors
  PARSE_ERROR = "PARSE_ERROR",
  UNKNOWN_ERROR = "UNKNOWN_ERROR",
}

/**
 * HTTP status code ranges
 */
export enum HttpStatusRange {
  CLIENT_ERROR = 400,
  UNAUTHORIZED = 401,
  FORBIDDEN = 403,
  NOT_FOUND = 404,
  SERVER_ERROR = 500,
  SERVICE_UNAVAILABLE = 503,
}

/**
 * Error severity levels
 */
export enum ErrorSeverity {
  LOW = "low",
  MEDIUM = "medium",
  HIGH = "high",
  CRITICAL = "critical",
}

/**
 * API error response structure
 */
export interface ApiErrorResponse {
  message?: string;
  error?: string;
  errors?: Array<{
    field?: string;
    message: string;
    code?: string;
  }>;
  statusCode?: number;
  timestamp?: string;
  path?: string;
}

/**
 * Base error context
 */
export interface ErrorContext {
  endpoint?: string;
  method?: string;
  statusCode?: number;
  requestId?: string;
  timestamp?: string;
  userId?: string;
  [key: string]: unknown;
}
