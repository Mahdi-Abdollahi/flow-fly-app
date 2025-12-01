export default function FlowBuilderLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <h1>Flow Builder</h1>
      {children}
    </div>
  );
}
