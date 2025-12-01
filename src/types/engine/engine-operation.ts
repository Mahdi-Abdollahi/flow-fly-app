import z from "zod";
import { IdSchema } from "../common";
import { FlowVersionSchema } from "../flows/flow-version";
import { PrivateAgentPackage, PublicAgentPackage } from "../piece-agents/agent";

// Re-export AgentPackage union type
export type AgentPackage =
  | z.infer<typeof PrivateAgentPackage>
  | z.infer<typeof PublicAgentPackage>;
export const AgentPackageSchema = z.union([
  PrivateAgentPackage,
  PublicAgentPackage,
]);

// Types that need to be defined as schemas (using z.any() for complex types not yet converted)
export const ProjectIdSchema = z.string();
export type ProjectId = z.infer<typeof ProjectIdSchema>;

export const AppConnectionValueSchema = z.any();
export type AppConnectionValue = z.infer<typeof AppConnectionValueSchema>;

export const FlowRunIdSchema = IdSchema;
export type FlowRunId = z.infer<typeof FlowRunIdSchema>;

export const FlowRunSchema = z.any(); // Complex type, using z.any() for now
export type FlowRun = z.infer<typeof FlowRunSchema>;

export const ExecutionTypeSchema = z.enum(["BEGIN", "RESUME"]);
export enum ExecutionType {
  BEGIN = "BEGIN",
  RESUME = "RESUME",
}

export const ExecutionStateSchema = z.object({
  steps: z.record(z.string(), z.any()), // StepOutput not yet converted
});
export type ExecutionState = z.infer<typeof ExecutionStateSchema>;

export const ResumePayloadSchema = z.object({
  body: z.unknown(),
  headers: z.record(z.string(), z.string()),
  queryParams: z.record(z.string(), z.string()),
});
export type ResumePayload = z.infer<typeof ResumePayloadSchema>;

export enum EngineOperationType {
  EXTRACT_AGENT_METADATA = "EXTRACT_AGENT_METADATA",
  EXECUTE_STEP = "EXECUTE_STEP",
  EXECUTE_TEST_FLOW = "EXECUTE_TEST_FLOW",
  EXECUTE_FLOW = "EXECUTE_FLOW",
  EXECUTE_PROPERTY = "EXECUTE_PROPERTY",
  EXECUTE_TRIGGER_HOOK = "EXECUTE_TRIGGER_HOOK",
  EXECUTE_VALIDATE_AUTH = "EXECUTE_VALIDATE_AUTH",
}

export enum TriggerHookType {
  ON_ENABLE = "ON_ENABLE",
  ON_DISABLE = "ON_DISABLE",
  HANDSHAKE = "HANDSHAKE",
  RENEW = "RENEW",
  RUN = "RUN",
  TEST = "TEST",
}

export const BaseEngineOperationSchema = z.object({
  projectId: ProjectIdSchema,
  workerToken: z.string(),
  serverUrl: z.string(),
  igniteSystemToken: z.string(),
});
export type BaseEngineOperation = z.infer<typeof BaseEngineOperationSchema>;

export const ExecuteValidateAuthOperationSchema =
  BaseEngineOperationSchema.extend({
    agent: AgentPackageSchema,
    auth: AppConnectionValueSchema,
  });
export type ExecuteValidateAuthOperation = z.infer<
  typeof ExecuteValidateAuthOperationSchema
>;

export const ExecuteExtractAgentMetadataSchema = AgentPackageSchema;
export type ExecuteExtractAgentMetadata = z.infer<
  typeof ExecuteExtractAgentMetadataSchema
>;

export const ExecuteStepOperationSchema = BaseEngineOperationSchema.extend({
  stepName: z.string(),
  flowVersion: FlowVersionSchema,
});
export type ExecuteStepOperation = z.infer<typeof ExecuteStepOperationSchema>;

export const ExecutePropsOptionsSchema = BaseEngineOperationSchema.extend({
  agent: AgentPackageSchema,
  propertyName: z.string(),
  stepName: z.string(),
  flowVersion: FlowVersionSchema,
  flowRun: FlowRunSchema.optional(),
  input: z.record(z.string(), z.unknown()),
});
export type ExecutePropsOptions = z.infer<typeof ExecutePropsOptionsSchema>;

export const BeginExecuteFlowOperationSchema = BaseEngineOperationSchema.extend(
  {
    flowVersion: FlowVersionSchema,
    flowRunId: FlowRunIdSchema,
    executionType: z.literal(ExecutionType.BEGIN),
    triggerPayload: z.unknown(),
  }
);
export type BeginExecuteFlowOperation = z.infer<
  typeof BeginExecuteFlowOperationSchema
>;

export const ResumeExecuteFlowOperationSchema =
  BaseEngineOperationSchema.extend({
    flowVersion: FlowVersionSchema,
    flowRunId: FlowRunIdSchema,
    executionType: z.literal(ExecutionType.RESUME),
    executionState: ExecutionStateSchema,
    tasks: z.number(),
    resumePayload: ResumePayloadSchema,
  });
export type ResumeExecuteFlowOperation = z.infer<
  typeof ResumeExecuteFlowOperationSchema
>;

export const ExecuteFlowOperationSchema = z.discriminatedUnion(
  "executionType",
  [BeginExecuteFlowOperationSchema, ResumeExecuteFlowOperationSchema]
);
export type ExecuteFlowOperation = z.infer<typeof ExecuteFlowOperationSchema>;

export const EngineTestOperationSchema = BeginExecuteFlowOperationSchema.extend(
  {
    /**
     * original flow version that the current test flow version is derived from.
     * Used to generate the test execution context.
     */
    sourceFlowVersion: FlowVersionSchema,
  }
);
export type EngineTestOperation = z.infer<typeof EngineTestOperationSchema>;

export const TriggerPayloadSchema = z.object({
  body: z.unknown(),
  headers: z.record(z.string(), z.string()),
  queryParams: z.record(z.string(), z.string()),
});
export type TriggerPayload<T = unknown> = z.infer<
  typeof TriggerPayloadSchema
> & {
  body: T;
};

export const ExecuteTriggerOperationSchema = BaseEngineOperationSchema.extend({
  hookType: z.nativeEnum(TriggerHookType),
  flowVersion: FlowVersionSchema,
  webhookUrl: z.string(),
  triggerPayload: TriggerPayloadSchema.optional(),
  edition: z.string().optional(),
  appWebhookUrl: z.string().optional(),
  webhookSecret: z.string().optional(),
});
export type ExecuteTriggerOperation<HT extends TriggerHookType> = z.infer<
  typeof ExecuteTriggerOperationSchema
> & {
  hookType: HT;
};

export const EventPayloadSchema = z.object({
  body: z.unknown(),
  rawBody: z.unknown().optional(),
  method: z.string(),
  headers: z.record(z.string(), z.string()),
  queryParams: z.record(z.string(), z.string()),
});
export type EventPayload<B = unknown> = z.infer<typeof EventPayloadSchema> & {
  body: B;
};

export const ParseEventResponseSchema = z.object({
  event: z.string().optional(),
  identifierValue: z.string().optional(),
  reply: z
    .object({
      headers: z.record(z.string(), z.string()),
      body: z.unknown(),
    })
    .optional(),
});
export type ParseEventResponse = z.infer<typeof ParseEventResponseSchema>;

export const AppEventListenerSchema = z.object({
  events: z.array(z.string()),
  identifierValue: z.string(),
});
export type AppEventListener = z.infer<typeof AppEventListenerSchema>;

export const ScheduleOptionsSchema = z.object({
  cronExpression: z.string(),
  timezone: z.string(),
});
export type ScheduleOptions = z.infer<typeof ScheduleOptionsSchema>;

export const ExecuteTestOrRunTriggerResponseSchema = z.object({
  success: z.boolean(),
  message: z.string().optional(),
  output: z.array(z.unknown()),
});
type ExecuteTestOrRunTriggerResponse = z.infer<
  typeof ExecuteTestOrRunTriggerResponseSchema
>;

export const ExecuteHandshakeTriggerResponseSchema = z.object({
  success: z.boolean(),
  message: z.string().optional(),
  response: z
    .object({
      status: z.number(),
      body: z.unknown().optional(),
      headers: z.record(z.string(), z.string()).optional(),
    })
    .optional(),
});
type ExecuteHandshakeTriggerResponse = z.infer<
  typeof ExecuteHandshakeTriggerResponseSchema
>;

export const ExecuteOnEnableTriggerResponseSchema = z.object({
  listeners: z.array(AppEventListenerSchema),
  scheduleOptions: ScheduleOptionsSchema.optional(),
});
type ExecuteOnEnableTriggerResponse = z.infer<
  typeof ExecuteOnEnableTriggerResponseSchema
>;

// Discriminated union based on hook type
export const ExecuteTriggerResponseSchema = <H extends TriggerHookType>(
  hookType: H
) => {
  switch (hookType) {
    case TriggerHookType.RUN:
    case TriggerHookType.TEST:
      return ExecuteTestOrRunTriggerResponseSchema;
    case TriggerHookType.HANDSHAKE:
      return ExecuteHandshakeTriggerResponseSchema;
    case TriggerHookType.RENEW:
    case TriggerHookType.ON_DISABLE:
      return z.object({});
    default:
      return ExecuteOnEnableTriggerResponseSchema;
  }
};

// Type-level discriminated union
export type ExecuteTriggerResponse<H extends TriggerHookType> =
  H extends TriggerHookType.RUN
    ? ExecuteTestOrRunTriggerResponse
    : H extends TriggerHookType.HANDSHAKE
    ? ExecuteHandshakeTriggerResponse
    : H extends TriggerHookType.TEST
    ? ExecuteTestOrRunTriggerResponse
    : H extends TriggerHookType.RENEW
    ? Record<string, never>
    : H extends TriggerHookType.ON_DISABLE
    ? Record<string, never>
    : ExecuteOnEnableTriggerResponse;

export const ExecuteActionResponseSchema = z.object({
  success: z.boolean(),
  output: z.unknown(),
  message: z.string().optional(),
});
export type ExecuteActionResponse = z.infer<typeof ExecuteActionResponseSchema>;

export const ValidExecuteValidateAuthResponseOutputSchema = z.object({
  valid: z.literal(true),
  metadata: z.record(z.string(), z.unknown()).optional(),
});

export const InvalidExecuteValidateAuthResponseOutputSchema = z.object({
  valid: z.literal(false),
  metadata: z.record(z.string(), z.unknown()).optional(),
  error: z.string(),
});

export const ExecuteValidateAuthResponseSchema = z.discriminatedUnion("valid", [
  ValidExecuteValidateAuthResponseOutputSchema,
  InvalidExecuteValidateAuthResponseOutputSchema,
]);
export type ExecuteValidateAuthResponse = z.infer<
  typeof ExecuteValidateAuthResponseSchema
>;

export enum EngineResponseStatus {
  OK = "OK",
  ERROR = "ERROR",
  TIMEOUT = "TIMEOUT",
}

export const EngineResponseSchema = <T extends z.ZodTypeAny>(
  responseSchema: T
) =>
  z.object({
    status: z.nativeEnum(EngineResponseStatus),
    response: responseSchema,
  });
export type EngineResponse<T> = {
  status: EngineResponseStatus;
  response: T;
};

// Union type for EngineOperation
export const EngineOperationSchema = z.union([
  ExecuteStepOperationSchema,
  ExecuteFlowOperationSchema,
  ExecutePropsOptionsSchema,
  ExecuteTriggerOperationSchema,
  ExecuteExtractAgentMetadataSchema,
  ExecuteValidateAuthOperationSchema,
]);
export type EngineOperation = z.infer<typeof EngineOperationSchema>;
