import z from "zod";
import { agentType, ExactVersionType, PackageType } from "../agent";
import { AgentScope } from "./get-agents-list";

export const AddAgentRequestBody = z.union([
  z.object(
    {
      packageType: z.literal(PackageType.ARCHIVE),
      scope: z.enum(AgentScope),
      agentName: z.string(),
      agentVersion: ExactVersionType,
      agentArchive: z.unknown(),
      agentType: z.optional(z.enum(agentType)),
    },
    {
      error: "Private Agent",
    }
  ),
  z.object(
    {
      packageType: z.literal(PackageType.REGISTRY),
      scope: z.enum(AgentScope),
      agentName: z.string(),
      agentVersion: ExactVersionType,
      agentType: z.optional(z.enum(agentType)),
    },
    {
      error: "NPM Agent",
    }
  ),
]);

export type AddAgentRequestBody = z.infer<typeof AddAgentRequestBody>;
