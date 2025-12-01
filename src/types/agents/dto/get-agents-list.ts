import { SeekPage } from "@/types/common";
import z from "zod";
import { AgentProviderWithFlowSchema } from "../agent";

export const ListAgentsRequestSchema = z.object({
  folderId: z.optional(z.string()),
  limit: z.optional(z.number()),
  cursor: z.optional(z.string()),
  status: z.optional(z.boolean()),
  projectId: z.string(),
  agents: z.optional(z.array(z.string())),
  search: z.optional(z.string()),
});

export type ListAgentRequest = z.infer<typeof ListAgentsRequestSchema>;

export const ListAgentsResponseSchema = SeekPage(AgentProviderWithFlowSchema);

export type ListAgentsResponse = z.infer<typeof ListAgentsResponseSchema>;
