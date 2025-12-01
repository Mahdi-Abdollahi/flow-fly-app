"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AgentProviderStatus, AgentProvider } from "@/types/agents/agent";

interface AgentInformationCardProps {
  agent: AgentProvider;
}

export function AgentInformationCard({ agent }: AgentInformationCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Agent Information</CardTitle>
        <CardDescription>Details about the associated agent</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <p className="text-sm font-medium text-muted-foreground">
            Agent Name
          </p>
          <p className="text-base">{agent.displayName}</p>
        </div>
        <div>
          <p className="text-sm font-medium text-muted-foreground">
            Agent Status
          </p>
          <Badge
            variant={
              agent.status === AgentProviderStatus.ENABLED
                ? "default"
                : "secondary"
            }
            className="mt-1"
          >
            {agent.status}
          </Badge>
        </div>
        <div>
          <p className="text-sm font-medium text-muted-foreground">
            Project ID
          </p>
          <p className="text-sm font-mono text-muted-foreground">
            {agent.projectId}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
