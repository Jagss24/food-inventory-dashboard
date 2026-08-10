const StatSkeleton = () => (
  <div className="min-h-36 animate-pulse rounded-xl border border-border bg-surface p-5">
    <div className="h-4 w-28 rounded bg-surface-muted" />
    <div className="mt-5 h-8 w-14 rounded bg-surface-muted" />
    <div className="mt-4 h-4 w-36 rounded bg-surface-muted" />
  </div>
);

const PanelSkeleton = () => (
  <div className="animate-pulse overflow-hidden rounded-xl border border-border bg-surface">
    <div className="border-b border-border px-5 py-5">
      <div className="h-5 w-44 rounded bg-surface-muted" />
      <div className="mt-2 h-4 w-56 max-w-full rounded bg-surface-muted" />
    </div>
    <div className="divide-y divide-border">
      {[0, 1, 2, 3].map((row) => (
        <div className="flex items-center gap-4 px-5 py-4" key={row}>
          <div className="size-12 shrink-0 rounded-lg bg-surface-muted" />
          <div className="min-w-0 flex-1">
            <div className="h-4 w-40 max-w-full rounded bg-surface-muted" />
            <div className="mt-2 h-3 w-28 rounded bg-surface-muted" />
          </div>
          <div className="h-4 w-16 rounded bg-surface-muted" />
        </div>
      ))}
    </div>
  </div>
);

const DashboardSkeleton = () => (
  <div className="space-y-6" aria-label="Loading dashboard" aria-busy="true">
    <div className="grid gap-4 md:grid-cols-3">
      <StatSkeleton />
      <StatSkeleton />
      <StatSkeleton />
    </div>
    <div className="grid gap-6 xl:grid-cols-5">
      <div className="xl:col-span-3">
        <PanelSkeleton />
      </div>
      <div className="xl:col-span-2">
        <PanelSkeleton />
      </div>
    </div>
  </div>
);

export default DashboardSkeleton;
