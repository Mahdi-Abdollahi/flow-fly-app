"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FlowStatus } from "@/types/flows/flow";
import { FlowVersionState } from "@/types/flows/flow-version";
import { PopulatedFlow } from "@/types/flows/flow";

interface FlowInformationCardProps {
  flow: PopulatedFlow;
}

export function FlowInformationCard({ flow }: FlowInformationCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Flow Information</CardTitle>
        <CardDescription>Basic details about this flow</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <p className="text-sm font-medium text-muted-foreground">
            Display Name
          </p>
          <p className="text-base">{flow.version.displayName}</p>
        </div>
        <div>
          <p className="text-sm font-medium text-muted-foreground">Status</p>
          <Badge
            variant={
              flow.status === FlowStatus.ENABLED ? "default" : "secondary"
            }
            className="mt-1"
          >
            {flow.status}
          </Badge>
        </div>
        <div>
          <p className="text-sm font-medium text-muted-foreground">State</p>
          <Badge variant="outline" className="mt-1">
            {flow.version.state}
          </Badge>
        </div>
        <div>
          <p className="text-sm font-medium text-muted-foreground">Valid</p>
          <Badge
            variant={flow.version.valid ? "default" : "destructive"}
            className="mt-1"
          >
            {flow.version.valid ? "Valid" : "Invalid"}
          </Badge>
        </div>
        {flow.version.updatedBy && (
          <div>
            <p className="text-sm font-medium text-muted-foreground">
              Updated By
            </p>
            <p className="text-base">{flow.version.updatedBy}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
