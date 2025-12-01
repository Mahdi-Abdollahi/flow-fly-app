"use client";

import { useState } from "react";
import { Search, Plus, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { AgentCard } from "@/components/agents/agent-card";
import { AgentFilters } from "@/components/agents/agent-filters";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { ListAgentsResponse } from "@/types/agents/dto/get-agents-list";
import { AgentProviderStatus } from "@/types/agents/agent";

const availableAgents = ["OpenAI GPT-4", "Claude", "Anthropic", "Gemini"];

interface AgentsListProps {
  agentsData: ListAgentsResponse;
}

export default function AgentsList({ agentsData }: AgentsListProps) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<
    "all" | "enabled" | "disabled"
  >("all");
  const [selectedAgents, setSelectedAgents] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState("10");

  const filteredAgents = agentsData.data.filter((agent) => {
    const matchesSearch = agent.flow.version.displayName
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "all" ||
      (statusFilter === "enabled" &&
        agent.status === AgentProviderStatus.ENABLED) ||
      (statusFilter === "disabled" &&
        agent.status === AgentProviderStatus.DISABLED);

    return matchesSearch && matchesStatus;
  });

  const totalPages = Math.ceil(
    filteredAgents.length / Number.parseInt(pageSize)
  );
  const startIndex = (currentPage - 1) * Number.parseInt(pageSize);
  const paginatedAgents = filteredAgents.slice(
    startIndex,
    startIndex + Number.parseInt(pageSize)
  );

  console.log("agents", agentsData);
  return (
    <div className="flex h-screen flex-col">
      {/* Header */}
      <header className="flex items-center justify-between border-b border-border px-6 py-4">
        <div className="flex items-center gap-4">
          <SidebarTrigger />
          <div>
            <h1 className="text-2xl font-semibold text-foreground">
              Workflow Agents
            </h1>
            <p className="text-sm text-muted-foreground">
              Manage and monitor your AI workflow agents
            </p>
          </div>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Create Agent
        </Button>
      </header>

      {/* Filters Bar */}
      <div className="border-b border-border px-6 py-4">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1 lg:max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search agents..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
            />
          </div>
          <AgentFilters
            statusFilter={statusFilter}
            setStatusFilter={setStatusFilter}
            selectedAgents={selectedAgents}
            setSelectedAgents={setSelectedAgents}
            availableAgents={availableAgents}
          />
        </div>
      </div>

      {/* Agent List */}
      <div className="flex-1 overflow-auto px-6 py-6">
        <div className="space-y-3">
          {paginatedAgents.length === 0 ? (
            <div className="flex h-64 items-center justify-center rounded-lg border border-dashed border-border">
              <div className="text-center">
                <p className="text-sm font-medium text-foreground">
                  No agents found
                </p>
                <p className="text-sm text-muted-foreground">
                  Try adjusting your filters or search query
                </p>
              </div>
            </div>
          ) : (
            paginatedAgents.map((agent) => (
              <AgentCard
                key={agent.id}
                agent={{
                  id: agent.id,
                  name: agent.flow.version.displayName,
                  description: agent.flow.version.trigger.displayName,
                  enabled: agent.status === AgentProviderStatus.ENABLED,
                  usedAgents: [],
                  lastRun: "",
                  runs: 0,
                  status:
                    agent.status === AgentProviderStatus.ENABLED
                      ? "active"
                      : "disabled",
                  flowId: agent.flow.id,
                }}
              />
            ))
          )}
        </div>
      </div>

      {/* Pagination Footer */}
      <div className="flex items-center justify-between border-t border-border px-6 py-4">
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Show</span>
          <Select value={pageSize} onValueChange={setPageSize}>
            <SelectTrigger className="w-20">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="5">5</SelectItem>
              <SelectItem value="10">10</SelectItem>
              <SelectItem value="20">20</SelectItem>
              <SelectItem value="50">50</SelectItem>
            </SelectContent>
          </Select>
          <span className="text-sm text-muted-foreground">
            of {filteredAgents.length} agents
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
          >
            <ChevronLeft className="h-4 w-4" />
            Previous
          </Button>
          <div className="flex items-center gap-1">
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              let pageNumber;
              if (totalPages <= 5) {
                pageNumber = i + 1;
              } else if (currentPage <= 3) {
                pageNumber = i + 1;
              } else if (currentPage >= totalPages - 2) {
                pageNumber = totalPages - 4 + i;
              } else {
                pageNumber = currentPage - 2 + i;
              }

              return (
                <Button
                  key={pageNumber}
                  variant={currentPage === pageNumber ? "default" : "outline"}
                  size="sm"
                  className="h-8 w-8 p-0"
                  onClick={() => setCurrentPage(pageNumber)}
                >
                  {pageNumber}
                </Button>
              );
            })}
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
          >
            Next
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
