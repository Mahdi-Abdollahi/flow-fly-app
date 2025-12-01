import { get } from "../client";
import { ValidationError, ParseError, safeAsync } from "@/lib/errors";
import { ErrorContext } from "@/lib/errors/types";
import { PopulatedFlowSchema } from "@/types/flows/flow";
import { ZodError } from "zod";

export interface GetFlowRequest {
  flowId: string;
  versionId?: string;
}

export async function getFlow(request: GetFlowRequest) {
  const context: ErrorContext = {
    endpoint: `/flows/${request.flowId}`,
    method: "GET",
    operation: "getFlow",
  };

  return safeAsync(async () => {
    const queryParams: Record<string, string> = {};

    if (request.versionId) {
      queryParams.versionId = request.versionId;
    }

    const queryString = new URLSearchParams(queryParams).toString();
    const endpoint = `/flows/${request.flowId}${
      queryString ? `?${queryString}` : ""
    }`;

    // Fetch data from API
    const response = await get<unknown>(endpoint, {
      retry: {
        maxRetries: 2,
        retryDelay: 1000,
      },
    });

    // Validate and parse response
    try {
      PopulatedFlowSchema.parse(response);
      return response;
    } catch (error) {
      if (error instanceof ZodError) {
        throw new ValidationError(
          "Invalid response format from flow API",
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
        "Failed to parse flow response",
        { ...context, response },
        error instanceof Error ? error : undefined
      );
    }
  }, context);
}
