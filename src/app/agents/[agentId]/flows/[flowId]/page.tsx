"use client";

import { useQuery } from "@tanstack/react-query";
import { getAgent } from "@/lib/api/agents/get-agent";
import { getFlow } from "@/lib/api/flows/get-flow";
import { useParams } from "next/navigation";
import { FlowDetailLoading } from "@/components/flows/flow-detail-loading";
import { FlowDetailError } from "@/components/flows/flow-detail-error";
import { FlowDetailNotFound } from "@/components/flows/flow-detail-not-found";
import { FlowDetailHeader } from "@/components/flows/flow-detail-header";
import { FlowInformationCard } from "@/components/flows/flow-information-card";
import { AgentInformationCard } from "@/components/agents/agent-information-card";
import { TriggerInformationCard } from "@/components/flows/trigger-information-card";
import { ScheduleInformationCard } from "@/components/flows/schedule-information-card";
import { AgentFlowRunResult } from "@/components/flows/agent-flow-run-result";
import { AgentProvider } from "@/types/agents/agent";
import { PopulatedFlow } from "@/types/flows/flow";
import { useListFlowRunsQuery } from "@/hooks/flow-run/list-flow-runs-query";

export default function FlowDetailPage() {
  const { agentId, flowId } = useParams<{ agentId: string; flowId: string }>();

  // Fetch agent data
  const {
    data: agent,
    isLoading: isLoadingAgent,
    error: agentError,
  } = useQuery<AgentProvider>({
    queryKey: ["agent", agentId],
    queryFn: async () => {
      const result = await getAgent({ id: agentId });
      return result as AgentProvider;
    },
    enabled: !!agentId,
  });

  // Fetch flow data
  const {
    data: flow,
    isLoading: isLoadingFlow,
    error: flowError,
  } = useQuery<PopulatedFlow>({
    queryKey: ["flow", flowId],
    queryFn: async () => {
      const result = await getFlow({ flowId });
      return result as PopulatedFlow;
    },
    enabled: !!flowId,
  });

  const { data: flowRuns, isLoading: isLoadingFlowRuns } = useListFlowRunsQuery(
    {
      projectId: "NRnOvP7aKLqpCG207h77G",
      flowId: flowId,
      limit: 10,
      cursor: "",
    }
  );

  const isLoading = isLoadingAgent || isLoadingFlow;
  const error = agentError || flowError;

  if (isLoading) {
    return <FlowDetailLoading />;
  }

  if (error) {
    return <FlowDetailError error={error} />;
  }

  if (!agent || !flow) {
    return <FlowDetailNotFound />;
  }

  return (
    <div className="container py-8">
      <div className="space-y-6">
        <FlowDetailHeader
          flowName={flow.version.displayName}
          agentName={agent.displayName}
        />

        <div className="grid gap-6 md:grid-cols-2">
          <FlowInformationCard flow={flow} />
          <AgentInformationCard agent={agent} />
        </div>

        <TriggerInformationCard trigger={flow.version.trigger} />

        {flow.schedule && <ScheduleInformationCard schedule={flow.schedule} />}

        <AgentFlowRunResult flowRuns={flowRuns} isLoading={isLoadingFlowRuns} />
      </div>
    </div>
  );
}
