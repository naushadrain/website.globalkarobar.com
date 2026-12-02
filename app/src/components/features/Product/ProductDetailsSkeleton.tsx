export default function ProductDetailsSkeleton() {
  return (
    <div className="max-w-7xl mx-auto p-4 md:p-8 animate-pulse">
      <div className="grid md:grid-cols-2 gap-8">
        {/* Image skeleton */}
        <div className="space-y-4">
          <div className="bg-gray-200 h-[350px] rounded-lg"></div>
          <div className="flex gap-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="w-20 h-20 bg-gray-200 rounded-lg"
              />
            ))}
          </div>
        </div>

        {/* Content skeleton */}
        <div className="space-y-4">
          <div className="h-6 bg-gray-200 rounded w-3/4" />
          <div className="h-5 bg-gray-200 rounded w-1/3" />
          <div className="h-10 bg-gray-200 rounded w-1/2" />
          <div className="h-12 bg-gray-200 rounded w-full" />
          <div className="h-12 bg-gray-200 rounded w-full" />
          <div className="h-40 bg-gray-200 rounded w-full" />
        </div>
      </div>
    </div>
  );
}
