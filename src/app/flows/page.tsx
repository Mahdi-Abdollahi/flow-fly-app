"use client";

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

  return (
    <div className="container py-8">
      <h1 className="text-3xl font-bold mb-6">Agents</h1>
      {flows?.data.map((flow) => (
        <div key={flow.id}>
          <h2>{flow.version.displayName}</h2>
        </div>
      ))}
    </div>
  );
}
