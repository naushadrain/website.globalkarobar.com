import { ImageIcon, Trash2 } from "lucide-react";
import Image from "next/image";

interface CartItemProps {
    item: any;
    isSelected: boolean;
    onToggleSelection: () => void;
    onQuantityChange: (itemId: string, newQuantity: number) => void;
    onDelete: (itemId: string) => void;
    color: string;
    size: string;
}

export function CartItem({
    item,
    isSelected,
    onToggleSelection,
    onQuantityChange,
    onDelete,
    color,
    size
}: CartItemProps) {
    const product = item?.product;
    const image = product?.images?.[0]?.image;
    const mrp = product?.mrpRate;
    const offerPercentage = product?.offer ?? 0;
    const discountedPrice =
        product?.priceAfterOffer ??
        (offerPercentage > 0
            ? Math.round(mrp - (mrp * offerPercentage) / 100)
            : mrp);

    const finalPricePerPiece = offerPercentage > 0 ? discountedPrice : mrp;

    const totalPrice = finalPricePerPiece * item?.quantity;

    const isOutOfStock =
        product?.stockCount <= product?.minimumOrderQuantity;
    return (
        <div className="p-4 hover:bg-gray-50 transition-colors">
            <div className="flex gap-4">
                {/* Checkbox */}
                <div className="shrink-0 pt-1">
                    <input
                        type="checkbox"
                        checked={isSelected}
                        disabled={isOutOfStock}
                        onChange={onToggleSelection}
                        className="w-4 h-4 rounded border-gray-300 text-gray-900 focus:ring-2 focus:ring-gray-400 cursor-pointer"
                    />
                </div>

                {/* Product Image */}
                <div className="shrink-0 relative">
                    {image ? (
                        <img
                            src={image}
                            alt={product?.productName}
                            className="w-20 h-20 object-cover rounded border border-gray-200"
                        />
                    ) : (
                        <div className="w-20 h-20 bg-gray-200 rounded border border-gray-300 flex items-center justify-center">
                            <ImageIcon size={50} />
                        </div>
                    )}
                </div>

                {/* Product Details */}
                <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-medium text-gray-900 mb-1">
                        {product?.productName}
                    </h3>
                    <p className="text-xs text-gray-500 mb-2">
                        {product?.productCode}
                    </p>
                    <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-gray-600">
                        <span className="flex items-center gap-1">
                            Color:
                            <span
                                className="inline-block w-4 h-4 rounded-full border border-gray-300 ml-1"
                                style={{ backgroundColor: item?.color }}
                                title={item?.color}
                            />
                        </span>
                        <span>Size: {item?.size}</span>
                    </div>
                </div>

                {/* Price & Quantity */}
                <div className="shrink-0 text-right">
                    <p className="text-base font-semibold text-orange-600 mb-3">
                        Rs. {discountedPrice?.toLocaleString() * item?.quantity}
                    </p>
                    {isOutOfStock && (
                        <p className="text-xs text-red-500 mt-1 font-medium">
                            Out of Stock
                        </p>
                    )}
                    {/* Quantity Controls */}
                    <div className="flex items-center gap-2 justify-end mb-2">
                        <button
                            onClick={() => onQuantityChange(item?._id, item?.quantity - 1)}
                            disabled={item?.quantity <= 1}
                            className="w-7 h-7 flex items-center justify-center border border-gray-300 rounded hover:bg-gray-100 text-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            −
                        </button>
                        <span className="w-10 text-center text-gray-800 text-sm font-medium">
                            {item?.quantity}
                        </span>
                        <button
                            onClick={() => {
                                if (isOutOfStock) return;
                                onQuantityChange(item?._id, item?.quantity + 1);
                            }}
                            disabled={isOutOfStock}
                            className="w-7 h-7 flex items-center justify-center border border-gray-300 rounded hover:bg-gray-100 text-gray-600"
                        >
                            +
                        </button>
                    </div>

                    {/* Action Icons */}
                    <div className="flex items-center justify-end gap-3">
                        <button
                            onClick={() => {
                                onDelete(item?._id);
                            }}
                            className="text-gray-500 cursor-pointer  hover:text-red-500 transition-colors"
                            aria-label="Remove item"
                        >
                            <Trash2 size={20} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}