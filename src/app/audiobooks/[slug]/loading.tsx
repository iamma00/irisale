export default function AudiobookDetailLoading() {
  return (
    <div className="animate-pulse">
      {/* Amethyst header skeleton */}
      <div className="h-52 bg-gradient-to-br from-[#5b2b5f]/40 via-[#7b3b8f]/30 to-[#5b2b5f]/40" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left: cover + player */}
          <div>
            <div className="aspect-video bg-surface-container rounded-xl mb-6" />
            <div className="space-y-4">
              {/* Player skeleton */}
              <div className="rounded-xl bg-surface-container p-4 space-y-4">
                <div className="h-2 w-full bg-surface-container-high rounded-full" />
                <div className="flex items-center justify-between">
                  <div className="flex gap-2">
                    <div className="h-10 w-10 bg-surface-container-high rounded-full" />
                    <div className="h-12 w-12 bg-surface-container-high rounded-full" />
                    <div className="h-10 w-10 bg-surface-container-high rounded-full" />
                  </div>
                  <div className="h-4 w-24 bg-surface-container-high rounded" />
                </div>
              </div>
              {/* Info card skeleton */}
              <div className="rounded-xl bg-surface-container p-4 space-y-3">
                <div className="h-5 w-24 bg-surface-container-high rounded" />
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <div className="h-4 w-20 bg-surface-container-high rounded" />
                    <div className="h-4 w-24 bg-surface-container-high rounded" />
                  </div>
                ))}
              </div>
              <div className="h-12 bg-surface-container rounded-xl" />
              <div className="h-12 bg-surface-container rounded-xl" />
            </div>
          </div>

          {/* Right: description */}
          <div className="lg:col-span-2 space-y-6">
            <div className="h-6 w-52 bg-surface-container rounded" />
            <div className="space-y-3">
              <div className="h-4 w-full bg-surface-container rounded" />
              <div className="h-4 w-full bg-surface-container rounded" />
              <div className="h-4 w-3/4 bg-surface-container rounded" />
            </div>
            <div className="h-px bg-border" />
            <div className="h-6 w-28 bg-surface-container rounded" />
            <div className="rounded-xl bg-surface-container h-20" />
          </div>
        </div>
      </div>
    </div>
  );
}
