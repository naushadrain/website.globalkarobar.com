export default function CategorySkeleton() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {[...Array(8)].map((_, i) => (
        <div
          key={i}
          className="h-24 bg-gray-200 rounded-xl animate-pulse"
        />
      ))}
    </div>
  );
}
