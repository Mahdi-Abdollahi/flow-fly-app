import { useQuery } from "@tanstack/react-query";
import { ListFlowRunsRequestQuery } from "@/types/flows/flow-run/dto/list-flow-runs";
import { listFlowRuns } from "@/lib/api/flow-run/list-flow-runs";

export const useListFlowRunsQuery = (request: ListFlowRunsRequestQuery) => {
  return useQuery({
    queryKey: [
      "flow-runs",
      request.projectId,
      request.flowId,
      request.tags,
      request.status,
      request.limit,
      request.cursor,
      request.createdAfter,
      request.createdBefore,
      request.environment,
      request.excludeChildRuns,
    ],
    queryFn: () => listFlowRuns(request),
  });
};
