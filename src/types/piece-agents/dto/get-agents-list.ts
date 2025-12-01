import { PackageType, AgentCategory, agentType, VersionType } from "../agent";
import z from "zod";

export enum ApEdition {
  COMMUNITY = "ce",
  ENTERPRISE = "ee",
  CLOUD = "cloud",
}

export enum SuggestionType {
  ACTION = "ACTION",
  TRIGGER = "TRIGGER",
  ACTION_AND_TRIGGER = "ACTION_AND_TRIGGER",
}
export enum AgentSortBy {
  NAME = "NAME",
  DATE = "DATE",
}

export enum AgentOrderBy {
  ASC = "ASC",
  DESC = "DESC",
}

export const GetAgentRequestWithScopeParams = z.object({
  name: z.string(),
  scope: z.string(),
});

export type GetAgentRequestWithScopeParams = z.infer<
  typeof GetAgentRequestWithScopeParams
>;

export const GetAgentListRequest = z.object({
  name: z.string(),
  scope: z.string(),
});

export type GetAgentListRequest = z.infer<typeof GetAgentListRequest>;

export const GetAgentRequestParams = z.object({
  name: z.string(),
});

export type GetAgentRequestParams = z.infer<typeof GetAgentRequestParams>;

export const ListAgentsRequestQuery = z.object({
  release: z.optional(ExactVersionType),
  includeHidden: z.optional(z.boolean()),
  edition: z.optional(z.enum(ApEdition)),
  searchQuery: z.optional(z.string()),
  sortBy: z.optional(z.enum(AgentSortBy)),
  orderBy: z.optional(z.enum(AgentOrderBy)),
  categories: z.optional(z.array(z.enum(AgentCategory))),
  suggestionType: z.optional(z.enum(SuggestionType)),
});

export type ListAgentsRequestQuery = z.infer<typeof ListAgentsRequestQuery>;

export const AgentOptionRequest = z.object({
  packageType: z.enum(PackageType),
  agentType: z.enum(agentType),
  agentName: z.string(),
  agentVersion: VersionType,
  stepName: z.string(),
  propertyName: z.string(),
  flowId: z.string(),
  flowVersionId: z.string(),
  input: z.any(),
});

export type AgentOptionRequest = z.infer<typeof AgentOptionRequest>;

export enum AgentScope {
  PROJECT = "PROJECT",
  PLATFORM = "PLATFORM",
}
