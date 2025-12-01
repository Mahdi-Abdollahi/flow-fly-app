import { getFlowRun } from "@/lib/api/flow-run/get-flow-run";
import { GetFlowRunRequest } from "@/types/flows/flow-run/dto/get-flow-run";
import { useQuery } from "@tanstack/react-query";

export const useFlowRunQuery = (request: GetFlowRunRequest) => {
  return useQuery({
    queryKey: ["flow-run", request.flowRunId],
    queryFn: () => getFlowRun(request),
  });
};
