import z from "zod";
import { VersionType } from "../agent";

export const GetAgentRequestQuery = z.object({
  version: z.optional(VersionType),
});

export type GetAgentRequestQuery = z.infer<typeof GetAgentRequestQuery>;
