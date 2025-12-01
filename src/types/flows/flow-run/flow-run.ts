import { BaseModel, Id } from "../../common";
import { FlowId } from "../flow";
import { FlowVersionId } from "../flow-version";
import { ExecutionOutput, PauseMetadata } from "./execution-output";

export enum ExecutionOutputStatus {
  FAILED = "FAILED",
  QUOTA_EXCEEDED = "QUOTA_EXCEEDED",
  INTERNAL_ERROR = "INTERNAL_ERROR",
  PAUSED = "PAUSED",
  RUNNING = "RUNNING",
  STOPPED = "STOPPED",
  SUCCEEDED = "SUCCEEDED",
  TIMEOUT = "TIMEOUT",
}

export type FlowRunId = Id;

export enum RunTerminationReason {
  STOPPED_BY_HOOK = "STOPPED_BY_HOOK",
}

export type FlowRun = BaseModel & {
  _id: FlowRunId;
  conversationId?: string;
  projectId: string;
  flowId: FlowId;
  tags?: string[];
  flowVersionId: FlowVersionId;
  runGroupId?: string;
  flowDisplayName: string;
  terminationReason?: RunTerminationReason;
  logsFileId: string | null;
  tasks?: number;
  status: ExecutionOutputStatus;
  startTime: string;
  finishTime: string;
  environment: RunEnvironment;
  pauseMetadata?: PauseMetadata;
  executionOutput?: ExecutionOutput;
  parentRunId?: string | null;
  hasChildren?: boolean;
};

export enum RunEnvironment {
  PRODUCTION = "PRODUCTION",
  TESTING = "TESTING",
}

export enum FlowRetryStrategy {
  ON_LATEST_VERSION = "ON_LATEST_VERSION",
  FROM_FAILED_STEP = "FROM_FAILED_STEP",
}

export type FlowRetryPayload = {
  strategy: FlowRetryStrategy;
};
