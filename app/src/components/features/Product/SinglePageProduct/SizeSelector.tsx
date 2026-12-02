interface SizeSelectorProps {
  sizes: string[];
  selectedSize: string | null;
  onSizeSelect: (size: string) => void;
}

export default function SizeSelector({
  sizes,
  selectedSize,
  onSizeSelect,
}: SizeSelectorProps) {
  return (
    <div>
      <div className="text-sm font-medium text-gray-700 mb-2">Size:</div>
      <div className="flex flex-wrap gap-2">
        {sizes.map((size) => (
          <button
            key={size}
            onClick={() => onSizeSelect(size)}
            className={`px-4 py-2 rounded-md border text-sm font-medium transition
              ${
                selectedSize === size
                  ? "border-orange-500 bg-orange-50 text-orange-600"
                  : "border-gray-300 hover:border-orange-400"
              }`}
          >
            {size}
          </button>
        ))}
      </div>
    </div>
  );
}