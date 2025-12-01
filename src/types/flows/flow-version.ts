import { BaseModelSchema, Id, Nullable } from "@/types/common";
import z from "zod";
import { TriggerSchema } from "../triggers/trigger";
import { UserSchema } from "../user/user";

export type FlowVersionId = Id;

export enum FlowVersionState {
  LOCKED = "LOCKED",
  DRAFT = "DRAFT",
}

export const FlowVersionSchema = z.intersection(
  BaseModelSchema,
  z.object({
    flowId: z.string(),
    displayName: z.string(),
    trigger: TriggerSchema,
    updatedBy: Nullable(z.string()),
    valid: z.boolean(),
    state: z.enum(FlowVersionState),
  })
);

export type FlowVersion = z.infer<typeof FlowVersionSchema>;

export const FlowVersionMetadata = z.intersection(
  BaseModelSchema,
  z.object({
    flowId: z.string(),
    displayName: z.string(),
    valid: z.boolean(),
    state: z.enum(FlowVersionState),
    updatedBy: Nullable(z.string()),
    updatedByUser: Nullable(UserSchema),
  })
);

export type FlowVersionMetadata = z.infer<typeof FlowVersionMetadata>;
