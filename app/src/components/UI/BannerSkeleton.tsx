export default function BannerSkeleton() {
  return (
    <div className="h-[22vh] sm:h-[45vh] md:h-[55vh] lg:h-[60vh] 2xl:h-[40vh] max-h-[600px] bg-gray-200 animate-pulse flex items-center">
      <div className="max-w-7xl mx-auto w-full px-6 grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div className="h-10 bg-gray-300 rounded w-3/4"></div>
          <div className="h-6 bg-gray-300 rounded w-full"></div>
          <div className="h-6 bg-gray-300 rounded w-2/3"></div>
          <div className="flex gap-4 mt-6">
            <div className="h-10 w-32 bg-gray-300 rounded"></div>
            <div className="h-10 w-32 bg-gray-300 rounded"></div>
          </div>
        </div>

        <div className="h-80 bg-gray-300 rounded-lg"></div>
      </div>
    </div>
  );
}
