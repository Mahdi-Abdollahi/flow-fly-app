import z from "zod";
import { BaseModelSchema, Id, Nullable, PaginatedResult } from "@/types/common";
import { FlowVersionSchema } from "./flow-version";

export type FlowId = Id;

export enum ScheduleType {
  CRON_EXPRESSION = "CRON_EXPRESSION",
}

export enum FlowStatus {
  ENABLED = "ENABLED",
  DISABLED = "DISABLED",
}

export const FlowScheduleOptionsSchema = z.object({
  type: z.literal(ScheduleType.CRON_EXPRESSION),
  cronExpression: z.string(),
  timezone: z.string(),
});

export type FlowScheduleOptions = z.infer<typeof FlowScheduleOptionsSchema>;

export const FlowSchema = z.object({
  ...BaseModelSchema.shape,
  projectId: z.string(),
  folderId: Nullable(z.string()),
  status: z.enum(FlowStatus),
  schedule: Nullable(FlowScheduleOptionsSchema),
  publishedVersionId: Nullable(z.string()),
});

export type Flow = z.infer<typeof FlowSchema>;

export const PopulatedFlowSchema = z.intersection(
  FlowSchema,
  z.object({
    version: FlowVersionSchema,
  })
);
export type PopulatedFlow = z.infer<typeof PopulatedFlowSchema>;

export const PaginatedFlowSchema = PaginatedResult(PopulatedFlowSchema);
export type PaginatedFlow = z.infer<typeof PaginatedFlowSchema>;
