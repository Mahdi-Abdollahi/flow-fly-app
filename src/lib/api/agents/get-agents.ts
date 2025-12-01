import { get } from "../client";
import { ValidationError, ParseError, safeAsync } from "@/lib/errors";
import { ErrorContext } from "@/lib/errors/types";
import {
  ListAgentRequest,
  ListAgentsResponse,
  ListAgentsResponseSchema,
} from "@/types/agents/dto/get-agents-list";
import { ZodError } from "zod";

const context: ErrorContext = {
  endpoint: "/agent-provider/list",
  method: "GET",
  operation: "getAgents",
};

export async function getAgents(request: ListAgentRequest) {
  return safeAsync(async () => {
    const queryParams: Record<string, string> = {
      projectId: request.projectId,
      limit: request.limit?.toString() ?? "10",
    };

    if (request?.status !== undefined && typeof request?.status === "boolean") {
      queryParams.status = String(request.status);
    }

    if (request.cursor) {
      queryParams.cursor = request.cursor;
    }

    if (request.folderId) {
      queryParams.folderId = request.folderId;
    }

    if (request.search && request.search.trim().length > 0) {
      queryParams.search = request.search.trim();
    }

    const queryString = new URLSearchParams(queryParams);
    const endpoint = `/agent-provider/list?${queryString}`;

    // Fetch data from API
    const response = await get<unknown>(endpoint, {
      retry: {
        maxRetries: 2,
        retryDelay: 1000,
      },
    });

    // Validate and parse response
    try {
      ListAgentsResponseSchema.parse(response);
      return response as ListAgentsResponse;
    } catch (error) {
      if (error instanceof ZodError) {
        throw new ValidationError(
          "Invalid response format from agents API",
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
        "Failed to parse agents response",
        { ...context, response },
        error instanceof Error ? error : undefined
      );
    }
  }, context);
}
