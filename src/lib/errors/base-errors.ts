import {
  ErrorCode,
  ErrorSeverity,
  ErrorContext,
  ApiErrorResponse,
} from "./types";

/**
 * Base error class for all application errors
 */
export class AppError extends Error {
  public readonly code: ErrorCode;
  public readonly severity: ErrorSeverity;
  public readonly context: ErrorContext;
  public readonly originalError?: Error;
  public readonly timestamp: string;
  public readonly isRetryable: boolean;

  constructor(
    message: string,
    code: ErrorCode = ErrorCode.UNKNOWN_ERROR,
    severity: ErrorSeverity = ErrorSeverity.MEDIUM,
    context: ErrorContext = {},
    originalError?: Error,
    isRetryable: boolean = false
  ) {
    super(message);
    this.name = this.constructor.name;
    this.code = code;
    this.severity = severity;
    this.context = context;
    this.originalError = originalError;
    this.timestamp = new Date().toISOString();
    this.isRetryable = isRetryable;

    // Maintains proper stack trace for where our error was thrown (only available on V8)
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, this.constructor);
    }
  }

  /**
   * Convert error to JSON for logging
   */
  toJSON() {
    return {
      name: this.name,
      message: this.message,
      code: this.code,
      severity: this.severity,
      context: this.context,
      timestamp: this.timestamp,
      isRetryable: this.isRetryable,
      stack: this.stack,
      originalError: this.originalError
        ? {
            name: this.originalError.name,
            message: this.originalError.message,
            stack: this.originalError.stack,
          }
        : undefined,
    };
  }
}

/**
 * Network-related errors
 */
export class NetworkError extends AppError {
  constructor(
    message: string,
    context: ErrorContext = {},
    originalError?: Error
  ) {
    super(
      message,
      ErrorCode.NETWORK_ERROR,
      ErrorSeverity.HIGH,
      context,
      originalError,
      true // Network errors are typically retryable
    );
  }
}

/**
 * Timeout errors
 */
export class TimeoutError extends AppError {
  constructor(
    message: string = "Request timeout",
    context: ErrorContext = {},
    originalError?: Error
  ) {
    super(
      message,
      ErrorCode.TIMEOUT_ERROR,
      ErrorSeverity.MEDIUM,
      context,
      originalError,
      true // Timeout errors are retryable
    );
  }
}

/**
 * API errors from the server
 */
export class ApiError extends AppError {
  public readonly statusCode: number;
  public readonly apiResponse?: ApiErrorResponse;

  constructor(
    message: string,
    statusCode: number,
    apiResponse?: ApiErrorResponse,
    context: ErrorContext = {},
    originalError?: Error
  ) {
    const code = ApiError.getErrorCode(statusCode);
    const severity = ApiError.getSeverity(statusCode);
    const isRetryable = ApiError.isRetryable(statusCode);

    super(
      message,
      code,
      severity,
      { ...context, statusCode },
      originalError,
      isRetryable
    );

    this.statusCode = statusCode;
    this.apiResponse = apiResponse;
  }

  /**
   * Get error code based on HTTP status
   */
  private static getErrorCode(statusCode: number): ErrorCode {
    if (statusCode === 401) return ErrorCode.UNAUTHORIZED;
    if (statusCode === 403) return ErrorCode.FORBIDDEN;
    if (statusCode === 404) return ErrorCode.NOT_FOUND;
    if (statusCode === 400) return ErrorCode.BAD_REQUEST;
    if (statusCode === 422) return ErrorCode.VALIDATION_ERROR;
    if (statusCode === 429) return ErrorCode.RATE_LIMIT_EXCEEDED;
    if (statusCode >= 500) return ErrorCode.SERVER_ERROR;
    if (statusCode === 503) return ErrorCode.SERVICE_UNAVAILABLE;
    return ErrorCode.API_ERROR;
  }

  /**
   * Get severity based on HTTP status
   */
  private static getSeverity(statusCode: number): ErrorSeverity {
    if (statusCode >= 500) return ErrorSeverity.CRITICAL;
    if (statusCode === 401 || statusCode === 403) return ErrorSeverity.HIGH;
    if (statusCode === 429) return ErrorSeverity.MEDIUM;
    return ErrorSeverity.MEDIUM;
  }

  /**
   * Determine if error is retryable based on status code
   */
  private static isRetryable(statusCode: number): boolean {
    // Retryable: 429 (rate limit), 500-503 (server errors), 408 (timeout)
    return (
      statusCode === 408 ||
      statusCode === 429 ||
      statusCode === 500 ||
      statusCode === 502 ||
      statusCode === 503 ||
      statusCode === 504
    );
  }

  /**
   * Get user-friendly error message
   */
  getUserMessage(): string {
    if (this.apiResponse?.message) {
      return this.apiResponse.message;
    }

    switch (this.statusCode) {
      case 401:
        return "You are not authorized to perform this action. Please log in.";
      case 403:
        return "You don't have permission to access this resource.";
      case 404:
        return "The requested resource was not found.";
      case 400:
        return "Invalid request. Please check your input.";
      case 422:
        return "Validation failed. Please check your input.";
      case 429:
        return "Too many requests. Please try again later.";
      case 500:
      case 502:
      case 503:
      case 504:
        return "Server error. Please try again later.";
      default:
        return this.message || "An error occurred. Please try again.";
    }
  }
}

/**
 * Validation errors (e.g., from Zod)
 */
export class ValidationError extends AppError {
  public readonly validationErrors: Array<{
    field?: string;
    message: string;
    code?: string;
  }>;

  constructor(
    message: string,
    validationErrors: Array<{
      field?: string;
      message: string;
      code?: string;
    }> = [],
    context: ErrorContext = {},
    originalError?: Error
  ) {
    super(
      message,
      ErrorCode.VALIDATION_ERROR,
      ErrorSeverity.LOW,
      context,
      originalError,
      false // Validation errors are not retryable
    );
    this.validationErrors = validationErrors;
  }
}

/**
 * Parse errors (e.g., JSON parsing, schema validation)
 */
export class ParseError extends AppError {
  constructor(
    message: string,
    context: ErrorContext = {},
    originalError?: Error
  ) {
    super(
      message,
      ErrorCode.PARSE_ERROR,
      ErrorSeverity.MEDIUM,
      context,
      originalError,
      false // Parse errors are not retryable
    );
  }
}
