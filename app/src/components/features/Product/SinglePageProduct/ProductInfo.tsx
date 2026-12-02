import { IImages, IProduct } from "../../../../types/global.types";
import ShareButton from "../../../UI/ShareButton";
import ActionButtons from "./ActionButton";
import ColorSelector from "./ColorSelector";
import QuantitySelector from "./QuantitySelector";
import SizeSelector from "./SizeSelector";
import { useIsLoggedIn } from "@/app/src/hooks/useIsLoggedIn";
import LoginToSeePrice from "../../../UI/LoginToSeePrice";

interface ProductInfoProps {
  product: IProduct | null;
  colors: IImages[];
  selectedColorIndex: number;
  onColorSelect: (index: number) => void;
  selectedColor: IImages | undefined;
  selectedSize: string | null;
  quantity: number;
  onSizeSelect: (size: string) => void;
  onQuantityChange: (quantity: number) => void;
  onAddToCart: () => void;
  handleBuy: () => void;
  superId: string;
}


export default function ProductInfo({
  product,
  colors,
  selectedColorIndex,
  onColorSelect,
  selectedColor,
  selectedSize,
  quantity,
  onSizeSelect,
  onQuantityChange,
  onAddToCart,
  handleBuy,
  superId
}: ProductInfoProps) {
  const isLoggedIn = useIsLoggedIn();

  if (!product) return null;

  const availableSizes = selectedColor?.sizesAvailable || [];
  const mrp = product.mrpRate;
  const offerPercentage = product.offer ?? 0;

  const discountedPrice =
    product.priceAfterOffer ??
    (offerPercentage > 0
      ? Math.round(mrp - (mrp * offerPercentage) / 100)
      : mrp);

  const finalPricePerPiece = offerPercentage > 0 ? discountedPrice : mrp;

  const totalPrice = finalPricePerPiece * quantity;
  return (
    <div className="space-y-6 shadow-sm p-4">
      <h1 className="text-2xl font-bold text-gray-800">
        {product.productName}
      </h1>

      {isLoggedIn ? (
      <div className="space-y-1">
        {/* MRP */}
        <div className={product?.mrpRate !== product?.priceAfterOffer ? "line-through text-orange-500" : "text-2xl font-bold text-orange-500"}>
          Rs. {mrp.toLocaleString()} <span className="text-[12px]">{product?.unitOfMeasure ? `/ ${product?.unitOfMeasure}`: ""}</span>
        </div>

        {/* Offer & discounted price */}
        {product?.mrpRate !== product?.priceAfterOffer && (
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-orange-500">
              Rs. {discountedPrice.toLocaleString()}
            </span>
          {
            offerPercentage > 0 && (
              <span className="text-sm text-gray-600">
                ({offerPercentage}% OFF)
              </span>
            )
          }
          </div>
        )}
      </div>
      ) : (
        <div className="rounded-lg border border-blue-100 bg-blue-50 px-4 py-3">
          <LoginToSeePrice className="text-base" />
          <p className="mt-1 text-xs text-gray-600">Prices are available to registered business buyers.</p>
        </div>
      )}

      <QuantitySelector
        quantity={quantity}
        minimumOrderQuantity={product.minimumOrderQuantity}
        onQuantityChange={onQuantityChange}
        stockCount={product.stockCount}
      />

      {isLoggedIn && (
        <div className="space-y-1">
          {/* Offer & discounted price */}
          <div>
            <div className="text-sm text-gray-600">Total Price:</div>
            <div className="text-2xl font-bold text-orange-500">
              Rs. {totalPrice.toLocaleString()}
            </div>
          </div>
        </div>
      )}

      <ColorSelector
        colors={colors}
        selectedIndex={selectedColorIndex}
        onSelect={onColorSelect}
      />

      {/* <ColorDisplay color={selectedColor} /> */}

      {availableSizes.length > 0 && (
        <SizeSelector
          sizes={availableSizes}
          selectedSize={selectedSize}
          onSizeSelect={onSizeSelect}
        />
      )}
      <ActionButtons handleBuy={handleBuy} onAddToCart={onAddToCart} createdBy={superId} />
      <ShareButton />
    </div>
  );
}