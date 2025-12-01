import { get } from "../client";
import {
  ErrorContext,
  ParseError,
  safeAsync,
  ValidationError,
} from "@/lib/errors";
import {
  GetFlowRunRequest,
  GetFlowRunResponseSchema,
} from "@/types/flows/flow-run/dto/get-flow-run";
import { ZodError } from "zod";

const context: ErrorContext = {
  endpoint: "/flow-runs",
  method: "GET",
  operation: "getFlowRun",
};

export async function getFlowRun(request: GetFlowRunRequest) {
  return safeAsync(async () => {
    const response = await get<unknown>(`/flow-runs/${request.flowRunId}`);

    try {
      GetFlowRunResponseSchema.parse(response);
      return response;
    } catch (error) {
      if (error instanceof ZodError) {
        throw new ValidationError(
          "Invalid response format from flow run API",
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
        "Failed to parse flow run response",
        { ...context, response },
        error instanceof Error ? error : undefined
      );
    }
  }, context);
}
