"use client";

import AgentsList from "@/components/agents/agents-list";
import { useListAgentsQuery } from "@/hooks/agents/use-list-agents-query";

export default function AgentsPage() {
  const { data: agents, isLoading, error } = useListAgentsQuery();

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  if (!agents) {
    return <div>No agents found</div>;
  }

  console.log("agents", agents);

  return (
    <div className="container py-8">
      <AgentsList agentsData={agents} />
    </div>
  );
}
