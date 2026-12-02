
interface PriceDisplayProps {
  price: number;
}

export default function PriceDisplay({ price }: PriceDisplayProps) {
  return (
    <div>
      <div className="text-sm text-gray-600">Price:</div>
      <div className="flex items-baseline gap-2">
        <span className="text-2xl font-bold text-orange-500">
          Rs.{price.toLocaleString()}.00
        </span>
        <span className="text-gray-500 text-xl">/PIECE</span>
      </div>
    </div>
  );
}