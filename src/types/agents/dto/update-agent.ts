import { Type } from "lucide-react";
import z from "zod";

export const ChangeAgentStatusRequestSchema = z.object({
  id: z.string(),
  status: z.boolean(),
});

export type ChangeAgentStatusRequest = z.infer<
  typeof ChangeAgentStatusRequestSchema
>;

export const ChangeAgentDisplayNameRequestSchema = z.object({
  id: z.string(),
  displayName: z.string(),
});

export type ChangeAgentDisplayNameRequest = z.infer<
  typeof ChangeAgentDisplayNameRequestSchema
>;

export const ChangeAgentDisplayNameByFlowIdRequestSchema = z.object({
  flowId: z.string(),
  displayName: z.string(),
});

export type ChangeAgentDisplayNameByFlowIdRequest = z.infer<
  typeof ChangeAgentDisplayNameByFlowIdRequestSchema
>;

export const AddFolderToAgentRequestSchema = z.object({
  id: z.string(),
  folderId: z.optional(z.string()),
});

export type AddFolderToAgentRequest = z.infer<
  typeof AddFolderToAgentRequestSchema
>;
