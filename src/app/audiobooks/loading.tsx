export default function AudiobooksLoading() {
  return (
    <div className="animate-pulse">
      {/* Amethyst header skeleton */}
      <div className="h-52 bg-gradient-to-br from-[#5b2b5f]/40 via-[#7b3b8f]/30 to-[#5b2b5f]/40" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Search bar skeleton */}
        <div className="h-14 bg-surface-container rounded-xl mb-6" />
        {/* Genre chips skeleton */}
        <div className="flex gap-2 mb-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              className="h-8 w-24 bg-surface-container rounded-full"
            />
          ))}
        </div>
        {/* Language chips skeleton */}
        <div className="flex gap-2 mb-8">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="h-8 w-16 bg-surface-container rounded-full"
            />
          ))}
        </div>

        <div className="h-px bg-border mb-6" />
        <div className="h-4 w-40 bg-surface-container rounded mb-6" />

        {/* Audiobook cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="rounded-xl bg-surface-container overflow-hidden"
            >
              <div className="aspect-video bg-surface-container-high" />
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
