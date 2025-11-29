"use client";

import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface AgentFiltersProps {
  statusFilter: "all" | "enabled" | "disabled";
  setStatusFilter: (value: "all" | "enabled" | "disabled") => void;
  selectedAgents: string[];
  setSelectedAgents: (agents: string[]) => void;
  availableAgents: string[];
}

export function AgentFilters({
  statusFilter,
  setStatusFilter,
  selectedAgents,
  setSelectedAgents,
  availableAgents,
}: AgentFiltersProps) {
  const toggleAgent = (agent: string) => {
    setSelectedAgents(
      selectedAgents.includes(agent)
        ? selectedAgents.filter((a) => a !== agent)
        : [...selectedAgents, agent]
    );
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-sm text-muted-foreground">Filters:</span>

      {/* Status Filter */}
      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            size="sm"
            className="h-9 gap-2 bg-transparent"
          >
            Status
            {statusFilter !== "all" && (
              <Badge variant="secondary" className="ml-1 px-1.5 py-0.5 text-xs">
                1
              </Badge>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-48 p-2" align="start">
          <div className="space-y-1">
            {(["all", "enabled", "disabled"] as const).map((status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={cn(
                  "flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors hover:bg-accent",
                  statusFilter === status && "bg-accent"
                )}
              >
                <div
                  className={cn(
                    "flex h-4 w-4 items-center justify-center rounded-sm border",
                    statusFilter === status
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-muted-foreground"
                  )}
                >
                  {statusFilter === status && <Check className="h-3 w-3" />}
                </div>
                <span className="capitalize">{status}</span>
              </button>
            ))}
          </div>
        </PopoverContent>
      </Popover>

      {/* Agent Type Filter */}
      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            size="sm"
            className="h-9 gap-2 bg-transparent"
          >
            Used Agents
            {selectedAgents.length > 0 && (
              <Badge variant="secondary" className="ml-1 px-1.5 py-0.5 text-xs">
                {selectedAgents.length}
              </Badge>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-56 p-2" align="start">
          <div className="space-y-1">
            {availableAgents.map((agent) => (
              <button
                key={agent}
                onClick={() => toggleAgent(agent)}
                className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors hover:bg-accent"
              >
                <div
                  className={cn(
                    "flex h-4 w-4 items-center justify-center rounded-sm border",
                    selectedAgents.includes(agent)
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-muted-foreground"
                  )}
                >
                  {selectedAgents.includes(agent) && (
                    <Check className="h-3 w-3" />
                  )}
                </div>
                <span>{agent}</span>
              </button>
            ))}
          </div>
          {selectedAgents.length > 0 && (
            <>
              <div className="my-2 h-px bg-border" />
              <Button
                variant="ghost"
                size="sm"
                className="w-full justify-start text-xs"
                onClick={() => setSelectedAgents([])}
              >
                Clear filters
              </Button>
            </>
          )}
        </PopoverContent>
      </Popover>

      {/* Active Filter Badges */}
      {statusFilter !== "all" && (
        <Badge
          variant="secondary"
          className="gap-1 px-2 py-1 hover:bg-secondary/80"
        >
          Status: {statusFilter}
          <button
            onClick={() => setStatusFilter("all")}
            className="ml-1 rounded-sm hover:bg-background/20"
          >
            <span className="sr-only">Remove filter</span>×
          </button>
        </Badge>
      )}
      {selectedAgents.map((agent) => (
        <Badge
          key={agent}
          variant="secondary"
          className="gap-1 px-2 py-1 hover:bg-secondary/80"
        >
          {agent}
          <button
            onClick={() => toggleAgent(agent)}
            className="ml-1 rounded-sm hover:bg-background/20"
          >
            <span className="sr-only">Remove filter</span>×
          </button>
        </Badge>
      ))}
    </div>
  );
}
