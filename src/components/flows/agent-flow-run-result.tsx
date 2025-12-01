"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FlowRun, ExecutionOutputStatus } from "@/types/flows/flow-run/flow-run";
import { ListFlowRunsResponse } from "@/types/flows/flow-run/dto/list-flow-runs";

interface AgentFlowRunResultProps {
  flowRuns: ListFlowRunsResponse | undefined;
  isLoading: boolean;
}

export function AgentFlowRunResult({
  flowRuns,
  isLoading,
}: AgentFlowRunResultProps) {
  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Flow Run Results</CardTitle>
          <CardDescription>Loading run statistics...</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">Loading...</p>
        </CardContent>
      </Card>
    );
  }

  if (!flowRuns || !flowRuns.data || flowRuns.data.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Flow Run Results</CardTitle>
          <CardDescription>Run statistics and last execution</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">No flow runs found</p>
        </CardContent>
      </Card>
    );
  }

  const runs = flowRuns.data;
  const lastRun = runs[0]; // Assuming runs are sorted by most recent first

  // Count runs by status
  const successfulCount = runs.filter(
    (run) => run.status === ExecutionOutputStatus.SUCCEEDED
  ).length;

  const failedCount = runs.filter((run) =>
    [
      ExecutionOutputStatus.FAILED,
      ExecutionOutputStatus.QUOTA_EXCEEDED,
      ExecutionOutputStatus.INTERNAL_ERROR,
      ExecutionOutputStatus.TIMEOUT,
    ].includes(run.status)
  ).length;

  const runningCount = runs.filter(
    (run) => run.status === ExecutionOutputStatus.RUNNING
  ).length;

  const getStatusBadgeVariant = (status: ExecutionOutputStatus) => {
    switch (status) {
      case ExecutionOutputStatus.SUCCEEDED:
        return "default";
      case ExecutionOutputStatus.RUNNING:
        return "secondary";
      case ExecutionOutputStatus.FAILED:
      case ExecutionOutputStatus.QUOTA_EXCEEDED:
      case ExecutionOutputStatus.INTERNAL_ERROR:
      case ExecutionOutputStatus.TIMEOUT:
        return "destructive";
      default:
        return "outline";
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Flow Run Results</CardTitle>
        <CardDescription>Run statistics and last execution</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Statistics */}
        <div className="grid grid-cols-3 gap-4">
          <div className="space-y-1">
            <p className="text-sm font-medium text-muted-foreground">
              Successful
            </p>
            <p className="text-2xl font-bold text-green-600">
              {successfulCount}
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-sm font-medium text-muted-foreground">Failed</p>
            <p className="text-2xl font-bold text-red-600">{failedCount}</p>
          </div>
          <div className="space-y-1">
            <p className="text-sm font-medium text-muted-foreground">Running</p>
            <p className="text-2xl font-bold text-blue-600">{runningCount}</p>
          </div>
        </div>

        {/* Last Run Details */}
        {lastRun && (
          <div className="space-y-4 border-t pt-4">
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-2">
                Last Run
              </p>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Status</span>
                  <Badge
                    variant={getStatusBadgeVariant(lastRun.status)}
                    className="mt-1"
                  >
                    {lastRun.status}
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Start Time</span>
                  <span className="text-sm text-muted-foreground">
                    {formatDate(lastRun.startTime)}
                  </span>
                </div>
                {lastRun.finishTime && (
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Finish Time</span>
                    <span className="text-sm text-muted-foreground">
                      {formatDate(lastRun.finishTime)}
                    </span>
                  </div>
                )}
                {lastRun.tasks !== undefined && (
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Tasks</span>
                    <span className="text-sm text-muted-foreground">
                      {lastRun.tasks}
                    </span>
                  </div>
                )}
                {lastRun.environment && (
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Environment</span>
                    <Badge variant="outline" className="mt-1">
                      {lastRun.environment}
                    </Badge>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

