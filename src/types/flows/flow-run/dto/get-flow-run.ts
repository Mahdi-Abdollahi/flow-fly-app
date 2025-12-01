import { FlowRunSchema } from "@/types/engine/engine-operation";
import { z } from "zod";

export const GetFlowRunRequestSchema = z.object({
  flowRunId: z.string(),
});

export type GetFlowRunRequest = z.infer<typeof GetFlowRunRequestSchema>;

export const GetFlowRunResponseSchema = FlowRunSchema;

export type GetFlowRunResponse = z.infer<typeof GetFlowRunResponseSchema>;
