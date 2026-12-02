export default function ProductSliderSkeleton() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="h-8 w-48 bg-gray-300 rounded mb-6 animate-pulse"></div>

      <div className="flex gap-4 overflow-hidden">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="w-1/5 min-w-[200px] bg-white rounded-xl shadow p-3 animate-pulse"
          >
            <div className="h-40 bg-gray-300 rounded mb-3"></div>
            <div className="h-4 bg-gray-300 rounded w-3/4 mb-2"></div>
            <div className="h-4 bg-gray-300 rounded w-1/2"></div>
          </div>
        ))}
      </div>
    </div>
  );
}
