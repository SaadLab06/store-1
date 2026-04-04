export default function AdminLoading() {
  return (
    <div className="animate-pulse p-6">
      {/* Page header */}
      <div className="mb-6 flex items-center justify-between">
        <div className="h-8 w-48 rounded bg-muted" />
        <div className="h-10 w-32 rounded-lg bg-muted" />
      </div>

      {/* Stats row */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="rounded-xl bg-muted p-5">
            <div className="mb-3 h-4 w-24 rounded bg-muted/60" />
            <div className="h-8 w-16 rounded bg-muted/60" />
          </div>
        ))}
      </div>

      {/* Table skeleton */}
      <div className="rounded-xl bg-muted overflow-hidden">
        {/* Table header */}
        <div className="flex gap-4 px-4 py-3 border-b border-border/40">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-4 flex-1 rounded bg-muted/60" />
          ))}
        </div>
        {/* Table rows */}
        {[...Array(8)].map((_, rowIdx) => (
          <div
            key={rowIdx}
            className="flex items-center gap-4 px-4 py-4 border-b border-border/20 last:border-0"
          >
            <div className="h-10 w-10 rounded-lg bg-muted/60 shrink-0" />
            {[...Array(4)].map((_, colIdx) => (
              <div key={colIdx} className="h-4 flex-1 rounded bg-muted/60" />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
