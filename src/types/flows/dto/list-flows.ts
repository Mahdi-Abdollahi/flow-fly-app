import z from "zod";
import { FlowStatus, PopulatedFlowSchema } from "../flow";
import { Cursor, SeekPage } from "@/types/common";

export const ListFlowsRequestSchema = z.object({
  folderId: z.optional(z.string()),
  limit: z.optional(z.number()),
  cursor: z.optional(z.string()),
  status: z.optional(z.enum(FlowStatus)),
  projectId: z.string(),
});

export type ListFlowsRequest = z.infer<typeof ListFlowsRequestSchema>;

export const GetFlowQueryParamsRequest = z.object({
  versionId: z.optional(z.string()),
});

export type GetFlowQueryParamsRequest = z.infer<
  typeof GetFlowQueryParamsRequest
>;

export const ListFlowVersionRequest = z.object({
  limit: z.optional(z.number()),
  cursor: z.optional(z.string()),
});

export type ListFlowVersionRequest = Omit<
  z.infer<typeof ListFlowVersionRequest>,
  "cursor"
> & {
  cursor: Cursor | undefined;
};

export const ListFlowsResponseSchema = SeekPage(PopulatedFlowSchema);
export type ListFlowsResponse = z.infer<typeof ListFlowsResponseSchema>;
