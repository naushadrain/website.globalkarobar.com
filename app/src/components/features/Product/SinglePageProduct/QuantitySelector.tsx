import QuantityInput from "../../../UI/QuantityInput";

interface QuantitySelectorProps {
  quantity: number;
  minimumOrderQuantity: number;
  onQuantityChange: (quantity: number) => void;
  stockCount: number;
}

export default function QuantitySelector({
  quantity,
  minimumOrderQuantity,
  onQuantityChange,
  stockCount,
}: QuantitySelectorProps) {
  return (
    <div className="bg-gray-50">
      <div className="text-sm text-gray-600 mb-1">Quantity:</div>
      <div className="flex items-center gap-4">
        <QuantityInput
          value={quantity}
          min={minimumOrderQuantity || 1}
          max={Math.max(stockCount || 0, minimumOrderQuantity || 1)}
          onChange={onQuantityChange}
        />
        <span className="text-sm text-gray-500">
          MOQ: {minimumOrderQuantity}
        </span>
      </div>
    </div>
  );
}
