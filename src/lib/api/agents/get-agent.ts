import {
  ErrorContext,
  ParseError,
  safeAsync,
  ValidationError,
} from "@/lib/errors";
import { AgentProviderSchema } from "@/types/agents/agent";
import {
  GetAgentRequest,
  GetAgentRequestSchema,
} from "@/types/agents/dto/get-agent";
import { get } from "../client";
import { ZodError } from "zod";

const context: ErrorContext = {
  endpoint: "/agent-provider/list",
  method: "GET",
  operation: "getAgents",
};

export async function getAgent(request: GetAgentRequest) {
  return safeAsync(async () => {
    try {
      const validatedRequest = GetAgentRequestSchema.parse(request);

      const endpoint = `/agent-provider/${validatedRequest.id}`;

      const response = await get<unknown>(endpoint, {});

      try {
        AgentProviderSchema.parse(response);
        return response;
      } catch (error) {
        if (error instanceof ZodError) {
          throw new ValidationError(
            "Invalid response format from agent API",
            error.issues.map((err) => ({
              field: err.path.join("."),
              message: err.message,
              code: err.code,
            }))
          );
        }

        throw new ParseError(
          "Failed to parse agent response",
          { ...context },
          error instanceof Error ? error : undefined
        );
      }
    } catch (error) {
      if (error instanceof ZodError) {
        throw new ValidationError(
          "Invalid request format for agent API",
          error.issues.map((err) => ({
            field: err.path.join("."),
            message: err.message,
            code: err.code,
          }))
        );
      }
    }
  });
}
