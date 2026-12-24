export function ArchiveGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div
      aria-busy="true"
      aria-label="Loading artworks"
      className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
    >
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="overflow-hidden rounded-2xl border border-border bg-surface p-4"
        >
          <div className="skeleton-shimmer relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-surface-elevated" />
          <div className="mt-4 space-y-2.5">
            <div className="skeleton-shimmer relative h-3 w-24 overflow-hidden rounded bg-surface-elevated" />
            <div className="skeleton-shimmer relative h-5 w-4/5 overflow-hidden rounded bg-surface-elevated" />
            <div className="skeleton-shimmer relative h-3.5 w-2/3 overflow-hidden rounded bg-surface-elevated" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function ExhibitionsSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div aria-busy="true" className="grid gap-6 md:grid-cols-3">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="overflow-hidden rounded-2xl border border-border bg-surface p-5"
        >
          <div className="skeleton-shimmer relative h-52 w-full overflow-hidden rounded-xl bg-surface-elevated" />
          <div className="mt-4 space-y-3">
            <div className="skeleton-shimmer relative h-3 w-28 overflow-hidden rounded bg-surface-elevated" />
            <div className="skeleton-shimmer relative h-6 w-3/4 overflow-hidden rounded bg-surface-elevated" />
            <div className="skeleton-shimmer relative h-4 w-full overflow-hidden rounded bg-surface-elevated" />
          </div>
        </div>
      ))}
    </div>
  );
}
