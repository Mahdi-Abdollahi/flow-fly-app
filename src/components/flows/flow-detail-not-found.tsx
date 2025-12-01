import { SidebarTrigger } from "@/components/ui/sidebar";

interface FlowDetailNotFoundProps {
  message?: string;
}

export function FlowDetailNotFound({
  message = "Flow not found",
}: FlowDetailNotFoundProps) {
  return (
    <div className="container py-8">
      <div className="flex items-center gap-4">
        <SidebarTrigger />
      </div>
      <div className="mt-8 rounded-lg border border-dashed p-6 text-center">
        <p className="text-sm text-muted-foreground">{message}</p>
      </div>
    </div>
  );
}
