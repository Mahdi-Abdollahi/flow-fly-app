"use client";

import { useParams } from "next/navigation";

function FlowBuilderPage() {
  const { flowId } = useParams<{ flowId: string }>();

  return (
    <div>
      <h1>Flow Builder Page</h1>
      <p>Flow ID: {flowId}</p>
    </div>
  );
}

export default FlowBuilderPage;
