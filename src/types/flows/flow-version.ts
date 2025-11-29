import { BaseModelSchema, Nullable } from "@/types/common";
import z from "zod";
import { TriggerSchema } from "../triggers/trigger";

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
