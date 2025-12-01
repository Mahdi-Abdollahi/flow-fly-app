import z from "zod";

export const CreateAgentRequestSchema = z.object({
  displayName: z.string(),
  projectId: z.string(),
  folderId: z.optional(z.string()),
  flowId: z.optional(z.string()),
});

export type CreateAgentRequest = z.infer<typeof CreateAgentRequestSchema>;
