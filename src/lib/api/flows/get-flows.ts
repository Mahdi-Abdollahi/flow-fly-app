import { get } from "../client";
import { ValidationError, ParseError, safeAsync } from "@/lib/errors";
import { ErrorContext } from "@/lib/errors/types";
import {
  ListFlowsRequest,
  ListFlowsResponseSchema,
} from "@/types/flows/dto/list-flows";
import { ZodError } from "zod";

export async function getFlows(request: ListFlowsRequest) {
  const context: ErrorContext = {
    endpoint: "/flows",
    method: "GET",
    operation: "getFlows",
  };

  return safeAsync(async () => {
    const queryParams: Record<string, string> = {
      projectId: request.projectId,
      limit: request.limit?.toString() ?? "10",
    };

    if (request.cursor) {
      queryParams.cursor = request.cursor;
    }
    if (request.folderId) {
      queryParams.folderId = request.folderId;
    }
    if (request.status) {
      queryParams.status = request.status;
    }

    const queryString = new URLSearchParams(queryParams).toString();
    const endpoint = `/flows?${queryString}`;

    // Fetch data from API
    const response = await get<unknown>(endpoint, {
      retry: {
        maxRetries: 2,
        retryDelay: 1000,
      },
    });

    // Validate and parse response
    try {
      return ListFlowsResponseSchema.parse(response);
    } catch (error) {
      if (error instanceof ZodError) {
        throw new ValidationError(
          "Invalid response format from flows API",
          error.issues.map((err) => ({
            field: err.path.join("."),
            message: err.message,
            code: err.code,
          })),
          { ...context, response },
          error
        );
      }

      throw new ParseError(
        "Failed to parse flows response",
        { ...context, response },
        error instanceof Error ? error : undefined
      );
    }
  }, context);
}
