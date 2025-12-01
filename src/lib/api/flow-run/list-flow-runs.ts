import {
  ListFlowRunsRequestQuery,
  ListFlowRunsResponseSchema,
} from "@/types/flows/flow-run/dto/list-flow-runs";
import { get } from "../client";
import {
  ErrorContext,
  ParseError,
  safeAsync,
  ValidationError,
} from "@/lib/errors";
import { ZodError } from "zod";
import { FlowRun } from "@/types/flows/flow-run/flow-run";

const context: ErrorContext = {
  endpoint: "/flow-runs",
  method: "GET",
  operation: "listFlowRuns",
};

export async function listFlowRuns(request: ListFlowRunsRequestQuery) {
  return safeAsync(async () => {
    const queryParams: Record<string, string> = {
      projectId: request.projectId,
    };

    if (request.flowId) {
      queryParams.flowId = request.flowId;
    }

    if (request.tags) {
      queryParams.tags = request.tags.join(",");
    }

    if (request.status) {
      queryParams.status = request.status;
    }

    if (request.limit) {
      queryParams.limit = request.limit.toString();
    }

    if (request.cursor) {
      queryParams.cursor = request.cursor;
    }

    if (request.createdAfter) {
      queryParams.createdAfter = request.createdAfter;
    }

    if (request.createdBefore) {
      queryParams.createdBefore = request.createdBefore;
    }

    if (request.environment) {
      queryParams.environment = request.environment;
    }

    if (request.excludeChildRuns) {
      queryParams.excludeChildRuns = request.excludeChildRuns.toString();
    }

    const queryString = new URLSearchParams(queryParams).toString();
    const endpoint = `/flow-runs?${queryString}`;

    const response = await get<unknown>(endpoint);

    try {
      const parsedResponse = ListFlowRunsResponseSchema.parse(response);
      return {
        data: parsedResponse.data as FlowRun[],
        next: parsedResponse.next,
        previous: parsedResponse.previous,
      };
    } catch (error) {
      if (error instanceof ZodError) {
        throw new ValidationError(
          "Invalid response format from flow runs API",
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
        "Failed to parse flow runs response",
        { ...context, response },
        error instanceof Error ? error : undefined
      );
    }
  }, context);
}
