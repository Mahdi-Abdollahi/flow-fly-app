import { get } from "../client";

import {
  ListFlowsRequest,
  ListFlowsResponse,
  ListFlowsResponseSchema,
} from "@/types/flows/dto/list-flows";

export async function getFlows(request: ListFlowsRequest) {
  const queryParams: Record<string, string> = {
    projectId: request.projectId,
    limit: request.limit?.toString() ?? "10",
  };

  if (request.cursor) {
    queryParams.cursor = request.cursor;
  }
  if (request.folderId) {
    queryParams.folderId = request.folderId;
  }
  if (request.status) {
    queryParams.status = request.status;
  }

  const queryString = new URLSearchParams(queryParams).toString();
  const endpoint = `/flows?${queryString}`;

  const response = await get<ListFlowsResponse>(endpoint, {});

  console.log("response", response);

  return ListFlowsResponseSchema.parse(response);
}
