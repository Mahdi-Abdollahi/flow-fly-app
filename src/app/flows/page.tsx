"use client";

import AgentsList from "@/components/agents/agents-list";
import { getFlows } from "@/lib/api/flows/get-flows";
import { useQuery } from "@tanstack/react-query";

export default function AgentsPage() {
  const {
    data: flows,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["flows"],
    queryFn: () =>
      getFlows({
        limit: 10,
        projectId: "EeDVfaucUKXlpZn765op8",
      }),
  });

  if (isLoading) {
    return <div>Loading...</div>; // Replace with skeleton later
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  if (!flows) {
    return <div>No flows found</div>;
  }

  return (
    <div className="container py-8">
      <AgentsList agentsData={flows} />
    </div>
  );
}
