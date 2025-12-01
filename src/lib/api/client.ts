import {
  handleApiError,
  normalizeError,
  ParseError,
  NetworkError,
  TimeoutError,
  RetryConfig,
  withRetry,
  safeAsync,
} from "@/lib/errors";
import { ErrorContext } from "@/lib/errors/types";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;
const DEFAULT_TIMEOUT = 30000; // 30 seconds

/**
 * Request configuration options
 */
export interface RequestOptions extends RequestInit {
  timeout?: number;
  retry?: RetryConfig;
  skipErrorHandling?: boolean;
}

/**
 * Create an AbortController with timeout
 */
function createTimeoutController(timeout: number): AbortController {
  const controller = new AbortController();
  setTimeout(() => controller.abort(), timeout);
  return controller;
}

/**
 * Combine multiple AbortSignals into one
 */
function combineSignals(
  ...signals: (AbortSignal | undefined)[]
): AbortSignal | undefined {
  const validSignals = signals.filter((s): s is AbortSignal => s !== undefined);

  if (validSignals.length === 0) return undefined;
  if (validSignals.length === 1) return validSignals[0];

  // Use AbortSignal.any if available (modern browsers/Node 20+)
  if (typeof AbortSignal.any === "function") {
    return AbortSignal.any(validSignals);
  }

  // Fallback: create a combined signal manually
  const controller = new AbortController();

  validSignals.forEach((signal) => {
    if (signal.aborted) {
      controller.abort();
    } else {
      signal.addEventListener("abort", () => controller.abort(), {
        once: true,
      });
    }
  });

  return controller.signal;
}

/**
 * Core API client with comprehensive error handling
 */
export async function apiClient<T>(
  endpoint: string,
  options: RequestOptions = {}
): Promise<T> {
  const {
    timeout = DEFAULT_TIMEOUT,
    retry,
    skipErrorHandling = false,
    ...fetchOptions
  } = options;

  const context: ErrorContext = {
    endpoint,
    method: fetchOptions.method || "GET",
    url: `${API_BASE_URL}${endpoint}`,
  };

  // Validate environment variables
  if (!API_BASE_URL) {
    throw new Error(
      "API_BASE_URL is not configured. Please set NEXT_PUBLIC_API_URL environment variable."
    );
  }

  const executeRequest = async (): Promise<T> => {
    try {
      // Create timeout controller
      const timeoutController = createTimeoutController(timeout);
      const signal = combineSignals(
        fetchOptions.signal ?? (undefined as AbortSignal | undefined),
        timeoutController.signal
      );

      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...fetchOptions,
        signal,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.NEXT_PUBLIC_API_KEY}`,
          ...fetchOptions.headers,
        },
      });

      // Handle non-ok responses
      if (!response.ok) {
        if (skipErrorHandling) {
          throw new Error(
            `API Error: ${response.status} ${response.statusText}`
          );
        }
        await handleApiError(response, context);
      }

      // Parse JSON response with error handling
      try {
        const contentType = response.headers.get("content-type");
        if (contentType && contentType.includes("application/json")) {
          const data = await response.json();
          return data as T;
        }

        // Handle non-JSON responses
        const text = await response.text();
        if (text) {
          return text as unknown as T;
        }

        return undefined as T;
      } catch (parseError) {
        throw new ParseError(
          "Failed to parse API response",
          { ...context, responseText: await response.text().catch(() => "") },
          parseError instanceof Error ? parseError : undefined
        );
      }
    } catch (error) {
      // Handle AbortError (timeout)
      if (error instanceof Error && error.name === "AbortError") {
        throw new TimeoutError(
          `Request to ${endpoint} timed out after ${timeout}ms`,
          context,
          error
        );
      }

      // Handle network errors
      if (
        error instanceof TypeError &&
        (error.message.includes("fetch") ||
          error.message.includes("network") ||
          error.message.includes("Failed to fetch"))
      ) {
        throw new NetworkError(
          "Network request failed. Please check your internet connection.",
          context,
          error
        );
      }

      // Re-throw if already an AppError
      if (error instanceof Error && "code" in error) {
        throw error;
      }

      // Normalize other errors
      throw normalizeError(error, context);
    }
  };

  // Apply retry logic if configured
  if (retry && retry.maxRetries !== undefined && retry.maxRetries > 0) {
    return withRetry(executeRequest, retry, context);
  }

  return safeAsync(executeRequest, context);
}

/**
 * GET request
 */
export async function get<T>(
  endpoint: string,
  options: RequestOptions = {}
): Promise<T> {
  return apiClient<T>(endpoint, { ...options, method: "GET" });
}

/**
 * POST request
 */
export async function post<T>(
  endpoint: string,
  body: BodyInit | object,
  options: RequestOptions = {}
): Promise<T> {
  const bodyData =
    typeof body === "object" && !(body instanceof FormData)
      ? JSON.stringify(body)
      : body;

  return apiClient<T>(endpoint, {
    ...options,
    method: "POST",
    body: bodyData,
  });
}

/**
 * PATCH request
 */
export async function patch<T>(
  endpoint: string,
  body: BodyInit | object,
  options: RequestOptions = {}
): Promise<T> {
  const bodyData =
    typeof body === "object" && !(body instanceof FormData)
      ? JSON.stringify(body)
      : body;

  return apiClient<T>(endpoint, {
    ...options,
    method: "PATCH",
    body: bodyData,
  });
}

/**
 * PUT request
 */
export async function put<T>(
  endpoint: string,
  body: BodyInit | object,
  options: RequestOptions = {}
): Promise<T> {
  const bodyData =
    typeof body === "object" && !(body instanceof FormData)
      ? JSON.stringify(body)
      : body;

  return apiClient<T>(endpoint, {
    ...options,
    method: "PUT",
    body: bodyData,
  });
}

/**
 * DELETE request
 */
export async function deleteApi<T>(
  endpoint: string,
  options: RequestOptions = {}
): Promise<T> {
  return apiClient<T>(endpoint, { ...options, method: "DELETE" });
}
