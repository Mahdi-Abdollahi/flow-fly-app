import { AppError } from "./base-errors";
import { ErrorSeverity } from "./types";

/**
 * Error logger interface
 */
interface ErrorLogger {
  log(error: AppError): void;
  error(error: AppError): void;
  warn(error: AppError): void;
  info(error: AppError): void;
}

/**
 * Console-based error logger
 * In production, this could be replaced with a service like Sentry, LogRocket, etc.
 */
class ConsoleErrorLogger implements ErrorLogger {
  private isDevelopment = process.env.NODE_ENV === "development";

  log(error: AppError): void {
    if (this.isDevelopment) {
      console.log("[Error Log]", error.toJSON());
    }
  }

  error(error: AppError): void {
    const errorData = error.toJSON();

    if (this.isDevelopment) {
      console.error("[Error]", errorData);
    } else {
      // In production, send to error tracking service
      // Example: Sentry.captureException(error, { extra: errorData });
      console.error("[Error]", {
        code: error.code,
        message: error.message,
        severity: error.severity,
        context: error.context,
      });
    }
  }

  warn(error: AppError): void {
    if (this.isDevelopment) {
      console.warn("[Error Warning]", error.toJSON());
    }
  }

  info(error: AppError): void {
    if (this.isDevelopment) {
      console.info("[Error Info]", error.toJSON());
    }
  }
}

/**
 * Error logger instance
 */
const logger: ErrorLogger = new ConsoleErrorLogger();

/**
 * Log an error based on its severity
 */
export function logError(error: AppError): void {
  switch (error.severity) {
    case ErrorSeverity.CRITICAL:
    case ErrorSeverity.HIGH:
      logger.error(error);
      break;
    case ErrorSeverity.MEDIUM:
      logger.warn(error);
      break;
    case ErrorSeverity.LOW:
      logger.info(error);
      break;
    default:
      logger.log(error);
  }
}

/**
 * Export logger for direct use if needed
 */
export { logger };
