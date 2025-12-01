import { SidebarTrigger } from "@/components/ui/sidebar";

interface FlowDetailHeaderProps {
  flowName: string;
  agentName: string;
}

export function FlowDetailHeader({
  flowName,
  agentName,
}: FlowDetailHeaderProps) {
  return (
    <div className="flex items-center gap-4">
      <SidebarTrigger />
      <div>
        <h1 className="text-3xl font-bold">{flowName}</h1>
        <p className="text-sm text-muted-foreground">
          Flow details for agent: {agentName}
        </p>
      </div>
    </div>
  );
}
