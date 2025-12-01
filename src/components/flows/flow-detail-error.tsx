import { SidebarTrigger } from "@/components/ui/sidebar";

interface FlowDetailErrorProps {
  error: Error | unknown;
}

export function FlowDetailError({ error }: FlowDetailErrorProps) {
  return (
    <div className="container py-8">
      <div className="flex items-center gap-4">
        <SidebarTrigger />
      </div>
      <div className="mt-8 rounded-lg border border-destructive bg-destructive/10 p-6">
        <h2 className="text-lg font-semibold text-destructive">Error</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          {error instanceof Error
            ? error.message
            : "Failed to load flow details"}
        </p>
      </div>
    </div>
  );
}
