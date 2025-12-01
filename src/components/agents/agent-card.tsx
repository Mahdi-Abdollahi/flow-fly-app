"use client";

import { MoreVertical, Play, Pause, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import Link from "next/link";

interface Agent {
  id: string;
  name: string;
  description: string;
  enabled: boolean;
  usedAgents: string[];
  lastRun: string;
  runs: number;
  status: "active" | "disabled";
  flowId: string;
}

interface AgentCardProps {
  agent: Agent;
}

export function AgentCard({ agent }: AgentCardProps) {
  console.log("agentId", agent.id);
  console.log("flowId", agent.flowId);
  return (
    <Link href={`/agents/${agent.id}/flows/${agent.flowId}`} className="block">
      <div className="group relative rounded-lg border border-border bg-card p-4 transition-colors hover:border-accent/50 hover:bg-card/80">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 space-y-3">
            <div className="flex items-start gap-3">
              <div
                className={cn(
                  "mt-1 h-2 w-2 rounded-full",
                  agent.enabled ? "bg-success" : "bg-muted-foreground"
                )}
              />
              <div className="flex-1">
                <h3 className="text-base font-semibold text-foreground">
                  {agent.name}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {agent.description}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-sm">
              <div className="flex items-center gap-2">
                <span className="text-muted-foreground">Used Agents:</span>
                <div className="flex flex-wrap gap-1.5">
                  {agent.usedAgents.map((usedAgent) => (
                    <Badge
                      key={usedAgent}
                      variant="outline"
                      className="px-2 py-0.5 text-xs font-mono"
                    >
                      {usedAgent}
                    </Badge>
                  ))}
                </div>
              </div>
              <div className="h-4 w-px bg-border" />
              <span className="text-muted-foreground">
                {agent.runs.toLocaleString()} runs
              </span>
              <div className="h-4 w-px bg-border" />
              <span className="text-muted-foreground">
                Last run {agent.lastRun}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Badge
              variant={agent.enabled ? "default" : "secondary"}
              className={cn(
                "px-3 py-1",
                agent.enabled &&
                  "bg-success text-success-foreground hover:bg-success/90"
              )}
            >
              {agent.enabled ? "Enabled" : "Disabled"}
            </Badge>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 opacity-0 transition-opacity group-hover:opacity-100"
                >
                  <MoreVertical className="h-4 w-4" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem>
                  <Play className="mr-2 h-4 w-4" />
                  Run Now
                </DropdownMenuItem>
                <DropdownMenuItem>
                  {agent.enabled ? (
                    <>
                      <Pause className="mr-2 h-4 w-4" />
                      Disable
                    </>
                  ) : (
                    <>
                      <Play className="mr-2 h-4 w-4" />
                      Enable
                    </>
                  )}
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Settings className="mr-2 h-4 w-4" />
                  Configure
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-destructive">
                  Delete Agent
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </Link>
  );
}
