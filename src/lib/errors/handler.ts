import {
  AppError,
  NetworkError,
  TimeoutError,
  ApiError,
  ValidationError,
} from "./base-errors";
import { ErrorCode, ErrorContext } from "./types";
import { logError } from "./logger";
import { ZodError } from "zod";

/**
 * Retry configuration
 */
export interface RetryConfig {
  maxRetries?: number;
  retryDelay?: number; // in milliseconds
  retryableStatusCodes?: number[];
  retryableErrors?: ErrorCode[];
}

const DEFAULT_RETRY_CONFIG: Required<RetryConfig> = {
  maxRetries: 3,
  retryDelay: 1000,
  retryableStatusCodes: [408, 429, 500, 502, 503, 504],
  retryableErrors: [
    ErrorCode.NETWORK_ERROR,
    ErrorCode.TIMEOUT_ERROR,
    ErrorCode.SERVER_ERROR,
    ErrorCode.SERVICE_UNAVAILABLE,
    ErrorCode.RATE_LIMIT_EXCEEDED,
  ],
};

/**
 * Sleep utility for retry delays
 */
function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Check if an error is retryable
 */
function isRetryableError(error: AppError, config: RetryConfig = {}): boolean {
  const retryConfig = { ...DEFAULT_RETRY_CONFIG, ...config };

  if (!error.isRetryable) {
    return false;
  }

  if (error instanceof ApiError) {
    return retryConfig.retryableStatusCodes.includes(error.statusCode);
  }

  return retryConfig.retryableErrors.includes(error.code);
}

/**
 * Execute a function with retry logic
 */
export async function withRetry<T>(
  fn: () => Promise<T>,
  config: RetryConfig = {},
  context: ErrorContext = {}
): Promise<T> {
  const retryConfig = { ...DEFAULT_RETRY_CONFIG, ...config };
  let lastError: AppError | null = null;

  for (let attempt = 0; attempt <= retryConfig.maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      const appError = normalizeError(error, context);

      // Log the error
      logError(appError);

      // If not retryable or last attempt, throw
      if (
        !isRetryableError(appError, retryConfig) ||
        attempt === retryConfig.maxRetries
      ) {
        throw appError;
      }

      lastError = appError;

      // Calculate exponential backoff delay
      const delay = retryConfig.retryDelay * Math.pow(2, attempt);
      await sleep(delay);
    }
  }

  // This should never be reached, but TypeScript needs it
  throw (
    lastError || new AppError("Unknown error occurred", ErrorCode.UNKNOWN_ERROR)
  );
}

/**
 * Normalize various error types to AppError
 */
export function normalizeError(
  error: unknown,
  context: ErrorContext = {}
): AppError {
  // Already an AppError
  if (error instanceof AppError) {
    return error;
  }

  // Zod validation errors
  if (error instanceof ZodError) {
    const validationErrors = error.issues.map((err) => ({
      field: err.path.join("."),
      message: err.message,
      code: err.code,
    }));

    return new ValidationError(
      "Validation failed",
      validationErrors,
      context,
      error as Error
    );
  }

  // Standard Error objects
  if (error instanceof Error) {
    // Network errors
    if (
      error.message.includes("fetch") ||
      error.message.includes("network") ||
      error.message.includes("Failed to fetch")
    ) {
      return new NetworkError(
        "Network request failed. Please check your connection.",
        context,
        error
      );
    }

    // Timeout errors
    if (error.name === "TimeoutError" || error.message.includes("timeout")) {
      return new TimeoutError("Request timed out", context, error);
    }

    // Generic error
    return new AppError(
      error.message || "An unknown error occurred",
      ErrorCode.UNKNOWN_ERROR,
      undefined,
      context,
      error
    );
  }

  // String errors
  if (typeof error === "string") {
    return new AppError(error, ErrorCode.UNKNOWN_ERROR, undefined, context);
  }

  // Unknown error type
  return new AppError(
    "An unknown error occurred",
    ErrorCode.UNKNOWN_ERROR,
    undefined,
    context,
    error instanceof Error ? error : undefined
  );
}

/**
 * Handle API response errors
 */
export async function handleApiError(
  response: Response,
  context: ErrorContext = {}
): Promise<never> {
  let apiResponse: {
    message?: string;
    error?: string;
    errors?: unknown[];
  } | null = null;

  try {
    const contentType = response.headers.get("content-type");
    if (contentType && contentType.includes("application/json")) {
      apiResponse = await response.json();
    }
  } catch {
    // Failed to parse error response, continue with status text
  }

  const errorMessage =
    apiResponse?.message ||
    apiResponse?.error ||
    response.statusText ||
    `API request failed with status ${response.status}`;

  const apiErrorResponse = apiResponse
    ? {
        message: apiResponse.message || apiResponse.error,
        error: apiResponse.error,
        errors: Array.isArray(apiResponse.errors)
          ? apiResponse.errors.filter(
              (
                err
              ): err is { field?: string; message: string; code?: string } =>
                typeof err === "object" &&
                err !== null &&
                "message" in err &&
                typeof (err as { message: unknown }).message === "string"
            )
          : undefined,
        statusCode: response.status,
      }
    : undefined;

  const error = new ApiError(errorMessage, response.status, apiErrorResponse, {
    ...context,
    endpoint: context.endpoint || response.url,
    statusCode: response.status,
  });

  logError(error);
  throw error;
}

/**
 * Safe async wrapper that normalizes errors
 */
export async function safeAsync<T>(
  fn: () => Promise<T>,
  context: ErrorContext = {}
): Promise<T> {
  try {
    return await fn();
  } catch (error) {
    throw normalizeError(error, context);
  }
}
