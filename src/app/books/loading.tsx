export default function BooksLoading() {
  return (
    <div className="animate-pulse">
      {/* Emerald header skeleton */}
      <div className="h-52 bg-gradient-to-br from-[#06684a]/40 via-[#0d9b6f]/30 to-[#1a5a52]/40" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Search bar skeleton */}
        <div className="h-14 bg-surface-container rounded-xl mb-6" />
        {/* Filter chips skeleton */}
        <div className="flex gap-2 mb-8">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="h-8 w-20 bg-surface-container rounded-full"
            />
          ))}
        </div>

        <div className="h-px bg-border mb-6" />
        <div className="h-4 w-40 bg-surface-container rounded mb-6" />

        {/* Book cards grid */}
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
