import { AppError, ApiError, ValidationError, NetworkError, TimeoutError } from "./base-errors";
import { ErrorCode } from "./types";

/**
 * Check if an error is an instance of AppError
 */
export function isAppError(error: unknown): error is AppError {
  return error instanceof AppError;
}

/**
 * Check if an error is an API error
 */
export function isApiError(error: unknown): error is ApiError {
  return error instanceof ApiError;
}

/**
 * Check if an error is a validation error
 */
export function isValidationError(error: unknown): error is ValidationError {
  return error instanceof ValidationError;
}

/**
 * Check if an error is a network error
 */
export function isNetworkError(error: unknown): error is NetworkError {
  return error instanceof NetworkError;
}

/**
 * Check if an error is a timeout error
 */
export function isTimeoutError(error: unknown): error is TimeoutError {
  return error instanceof TimeoutError;
}

/**
 * Get user-friendly error message from any error
 */
export function getErrorMessage(error: unknown): string {
  if (isApiError(error)) {
    return error.getUserMessage();
  }

  if (isAppError(error)) {
    return error.message;
  }

  if (error instanceof Error) {
    return error.message;
  }

  if (typeof error === "string") {
    return error;
  }

  return "An unexpected error occurred. Please try again.";
}

/**
 * Get error code from any error
 */
export function getErrorCode(error: unknown): ErrorCode | undefined {
  if (isAppError(error)) {
    return error.code;
  }

  return undefined;
}

/**
 * Check if error is retryable
 */
export function isRetryable(error: unknown): boolean {
  if (isAppError(error)) {
    return error.isRetryable;
  }

  return false;
}

/**
 * Extract validation errors for display
 */
export function getValidationErrors(error: unknown): Array<{
  field?: string;
  message: string;
  code?: string;
}> {
  if (isValidationError(error)) {
    return error.validationErrors;
  }

  return [];
}

