import z from "zod";

export const GetAgentRequestSchema = z.object({
  id: z.string(),
});

export type GetAgentRequest = z.infer<typeof GetAgentRequestSchema>;
