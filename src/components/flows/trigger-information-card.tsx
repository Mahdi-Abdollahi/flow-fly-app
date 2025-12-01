"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trigger } from "@/types/triggers/trigger";

interface TriggerInformationCardProps {
  trigger: Trigger;
}

export function TriggerInformationCard({
  trigger,
}: TriggerInformationCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Trigger Information</CardTitle>
        <CardDescription>Details about the flow trigger</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <p className="text-sm font-medium text-muted-foreground">
            Trigger Name
          </p>
          <p className="text-base">{trigger.displayName}</p>
        </div>
        <div>
          <p className="text-sm font-medium text-muted-foreground">
            Trigger Type
          </p>
          <Badge variant="outline" className="mt-1">
            {trigger.type}
          </Badge>
        </div>
        <div>
          <p className="text-sm font-medium text-muted-foreground">Valid</p>
          <Badge
            variant={trigger.valid ? "default" : "destructive"}
            className="mt-1"
          >
            {trigger.valid ? "Valid" : "Invalid"}
          </Badge>
        </div>
      </CardContent>
    </Card>
  );
}
