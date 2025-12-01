import z from "zod";
import { BaseModelSchema, Id, Nullable } from "../common";
import { PopulatedFlowSchema } from "../flows/flow";

export type AgentId = Id;

export enum AgentProviderStatus {
  ENABLED = "ENABLED",
  DISABLED = "DISABLED",
}

export const AgentProviderSchema = z.object({
  ...BaseModelSchema.shape,
  displayName: z.string(),
  projectId: z.string(),
  folderId: Nullable(z.string()),
  flowId: Nullable(z.string()),
  toolsId: Nullable(z.string()),
  status: z.enum(AgentProviderStatus),
  publishedVersionId: z.optional(z.union([z.string(), z.null()])),
});

export type AgentProvider = z.infer<typeof AgentProviderSchema>;

export const AgentProviderWithFlowSchema = z.intersection(
  AgentProviderSchema,
  z.object({
    flow: PopulatedFlowSchema,
  })
);

export type AgentProviderWithFlow = z.infer<typeof AgentProviderWithFlowSchema>;
