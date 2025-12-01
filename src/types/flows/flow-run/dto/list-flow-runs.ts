import z from "zod";
import { Cursor, IdSchema, SeekPage } from "@/types/common";
import { ExecutionOutputStatus } from "../execution-output";
import { FlowRunSchema } from "@/types/engine/engine-operation";
import { FlowRun } from "../flow-run";

export const ListFlowRunsRequestQuery = z.object({
  projectId: z.string({}),
  flowId: z.optional(IdSchema),
  tags: z.optional(z.array(z.string({}))),
  status: z.optional(z.enum(ExecutionOutputStatus)),
  limit: z.optional(z.number({})),
  cursor: z.optional(z.string({})),
  createdAfter: z.optional(z.string({})),
  createdBefore: z.optional(z.string({})),
  environment: z.optional(z.string({})),
  excludeChildRuns: z.optional(z.boolean({})),
});

export type ListFlowRunsRequestQuery = z.infer<
  typeof ListFlowRunsRequestQuery
> & { cursor: Cursor };

export const ListFlowRunsResponseSchema = SeekPage(FlowRunSchema);

export type ListFlowRunsResponse = z.infer<
  typeof ListFlowRunsResponseSchema
> & { data: FlowRun[] };
