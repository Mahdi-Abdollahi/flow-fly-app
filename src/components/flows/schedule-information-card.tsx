"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { FlowScheduleOptions } from "@/types/flows/flow";

interface ScheduleInformationCardProps {
  schedule: FlowScheduleOptions;
}

export function ScheduleInformationCard({
  schedule,
}: ScheduleInformationCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Schedule</CardTitle>
        <CardDescription>Flow execution schedule</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <p className="text-sm font-medium text-muted-foreground">Type</p>
          <p className="text-base">{schedule.type}</p>
        </div>
        <div>
          <p className="text-sm font-medium text-muted-foreground">
            Cron Expression
          </p>
          <p className="font-mono text-base">{schedule.cronExpression}</p>
        </div>
        <div>
          <p className="text-sm font-medium text-muted-foreground">Timezone</p>
          <p className="text-base">{schedule.timezone}</p>
        </div>
      </CardContent>
    </Card>
  );
}
