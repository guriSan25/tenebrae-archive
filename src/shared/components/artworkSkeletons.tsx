export function ArchiveGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div
      aria-busy="true"
      aria-label="Loading artworks"
      className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3"
    >
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="overflow-hidden">
          <div className="skeleton-shimmer relative aspect-[4/5] w-full overflow-hidden border border-border bg-surface" />
          <div className="mt-4 space-y-2.5">
            <div className="skeleton-shimmer relative h-3 w-24 overflow-hidden bg-surface" />
            <div className="skeleton-shimmer relative h-5 w-4/5 overflow-hidden bg-surface" />
            <div className="skeleton-shimmer relative h-3.5 w-2/3 overflow-hidden bg-surface" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function ExhibitionsSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div aria-busy="true" className="grid gap-10 md:grid-cols-2">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="overflow-hidden border border-border bg-surface/40 p-6"
        >
          <div className="skeleton-shimmer relative h-60 w-full overflow-hidden bg-surface-elevated" />
          <div className="mt-5 space-y-3">
            <div className="skeleton-shimmer relative h-3 w-28 overflow-hidden bg-surface-elevated" />
            <div className="skeleton-shimmer relative h-6 w-3/4 overflow-hidden bg-surface-elevated" />
            <div className="skeleton-shimmer relative h-4 w-full overflow-hidden bg-surface-elevated" />
          </div>
        </div>
      ))}
    </div>
  );
}
