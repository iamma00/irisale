export default function Loading() {
  return (
    <div className="animate-pulse">
      {/* Hero skeleton */}
      <div className="h-64 bg-surface-container" />

      {/* Content skeleton */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Tabs skeleton */}
        <div className="flex gap-4 mb-8">
          <div className="h-10 w-32 bg-surface-container rounded-full" />
          <div className="h-10 w-32 bg-surface-container rounded-full" />
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="rounded-xl bg-surface-container overflow-hidden"
            >
              <div className="aspect-[3/4] bg-surface-container-high" />
              <div className="p-4 space-y-3">
                <div className="h-4 w-16 bg-surface-container-high rounded-full" />
                <div className="h-5 w-3/4 bg-surface-container-high rounded" />
                <div className="h-4 w-1/2 bg-surface-container-high rounded" />
                <div className="h-3 w-full bg-surface-container-high rounded" />
                <div className="h-9 w-full bg-surface-container-high rounded-lg mt-4" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
