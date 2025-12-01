import z from "zod";
import { MemorySchema } from "../flows/memory";
import { SampleDataSettingsObjectSchema } from "../flows/sample-data";
import { VersionTypeSchema } from "../common";
import { agentType, PackageType } from "../piece-agents/agent";

export const AUTHENTICATION_PROPERTY_NAME = "auth";
export const CONNECTION_NAME_PROPERTY_NAME = "connectionName";

export enum TriggerType {
  EMPTY = "EMPTY",
  WEBHOOK = "WEBHOOK",
  AGENT = "AGENT_TRIGGER",
}

export const CommonProps = z.object({
  name: z.string(),
  valid: z.boolean(),
  displayName: z.string(),
  nextAction: z.optional(z.any()),
  memories: z.optional(z.record(z.string(), MemorySchema)),
});

export const EmptyTriggerSchema = z.intersection(
  CommonProps,
  z.object({
    type: z.literal(TriggerType.EMPTY),
    settings: z.any(),
  })
);

export type EmptyTrigger = z.infer<typeof EmptyTriggerSchema>;

export const WebhookTriggerSchema = z.intersection(
  CommonProps,
  z.object({
    type: z.literal(TriggerType.WEBHOOK),
    settings: z.object({
      inputUiInfo: SampleDataSettingsObjectSchema,
    }),
  })
);

export type WebhookTrigger = z.infer<typeof WebhookTriggerSchema>;

export const AgentTriggerSettingsSchema = z.object({
  agentName: z.string({}),
  agentVersion: VersionTypeSchema,
  agentType: z.enum(agentType),
  packageType: z.enum(PackageType),
  triggerName: z.string({}),
  input: z.record(z.string({}), z.any()),
  inputUiInfo: SampleDataSettingsObjectSchema,
});

export type AgentTriggerSettings = z.infer<typeof AgentTriggerSettingsSchema>;

export const AgentTriggerSchema = z.intersection(
  CommonProps,
  z.object({
    type: z.literal(TriggerType.AGENT),
    settings: AgentTriggerSettingsSchema,
  })
);

export type AgentTrigger = z.infer<typeof AgentTriggerSchema>;

export const TriggerSchema = z.union([
  WebhookTriggerSchema,
  AgentTriggerSchema,
  EmptyTriggerSchema,
]);

export type Trigger = z.infer<typeof TriggerSchema>;
