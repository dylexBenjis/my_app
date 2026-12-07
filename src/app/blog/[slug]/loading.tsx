export default function Loading() {
  return (
    <div className="flex min-h-[70vh] w-full items-center justify-center" role="status">
      <span className="h-8 w-8 animate-spin rounded-full border-2 border-muted border-t-brand" />
      <span className="sr-only">Loading…</span>
    </div>
  );
}
