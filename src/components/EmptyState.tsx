export default function EmptyState({ title, body }: { title: string; body: string }) {
  return (
    <div className="mt-6 border border-dashed border-border px-4 py-8 text-center" role="status">
      <p className="text-sm font-medium text-foreground">{title}</p>
      <p className="mt-1 text-sm text-muted-foreground">{body}</p>
    </div>
  );
}