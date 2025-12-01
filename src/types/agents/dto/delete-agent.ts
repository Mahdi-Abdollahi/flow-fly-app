import z from "zod";

export const DeleteAgentRequestSchema = z.object({
  id: z.string(),
});

export type DeleteAgentRequest = z.infer<typeof DeleteAgentRequestSchema>;
