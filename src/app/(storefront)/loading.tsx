export default function StorefrontLoading() {
  return (
    <div className="animate-pulse">
      {/* Hero skeleton */}
      <section className="py-20 sm:py-28 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col items-center gap-4">
          <div className="h-4 w-32 rounded bg-muted" />
          <div className="h-12 w-2/3 rounded bg-muted" />
          <div className="h-5 w-1/2 rounded bg-muted" />
          <div className="h-5 w-2/5 rounded bg-muted" />
          <div className="mt-4 flex gap-4">
            <div className="h-12 w-40 rounded-lg bg-muted" />
            <div className="h-12 w-36 rounded-lg bg-muted" />
          </div>
        </div>
      </section>

      {/* Trust bar skeleton */}
      <div className="py-6 border-y border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex justify-center gap-8">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-5 w-32 rounded bg-muted" />
          ))}
        </div>
      </div>

      {/* Product grid skeleton */}
      <section className="py-16 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {[...Array(2)].map((_, sectionIdx) => (
            <div key={sectionIdx} className="mb-16">
              {/* Section header */}
              <div className="mb-6 flex items-center justify-between">
                <div className="h-7 w-40 rounded bg-muted" />
                <div className="h-4 w-20 rounded bg-muted" />
              </div>
              {/* Cards */}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {[...Array(4)].map((_, cardIdx) => (
                  <div
                    key={cardIdx}
                    className="rounded-xl overflow-hidden bg-muted"
                  >
                    <div className="aspect-square bg-muted/60" />
                    <div className="p-4 flex flex-col gap-3">
                      <div className="h-4 w-3/4 rounded bg-muted/60" />
                      <div className="h-3 w-1/2 rounded bg-muted/60" />
                      <div className="h-6 w-1/3 rounded bg-muted/60" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
