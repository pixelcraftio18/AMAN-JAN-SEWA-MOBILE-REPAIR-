export default function Loading() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center" role="status" aria-live="polite">
      <div className="flex flex-col items-center gap-3 text-navy-700">
        <span className="h-10 w-10 animate-spin rounded-full border-4 border-navy-100 border-t-saffron-500" />
        <span className="text-sm font-semibold">Loading…</span>
      </div>
    </div>
  );
}
