import { getAgents } from "@/lib/api/agents/get-agents";
import { useQuery } from "@tanstack/react-query";

export const useListAgentsQuery = () => {
  return useQuery({
    queryKey: ["agents"],
    queryFn: () =>
      getAgents({
        limit: 10,
        projectId: "NRnOvP7aKLqpCG207h77G",
      }),
  });
};
