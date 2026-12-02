import Image from "next/image";
import Link from "next/link";
import { IProduct } from "../../../types/global.types";
import { GetRandomRating, RenderStars } from "@/app/src/utils/randomRating.utils";
import { useIsLoggedIn } from "@/app/src/hooks/useIsLoggedIn";
import LoginToSeePrice from "../../UI/LoginToSeePrice";

export const ProductCard: React.FC<{ product: IProduct }> = ({ product }) => {
  const rating = GetRandomRating(product._id);
  const isOutOfStock = Number(product.stockCount) <= 0;
  const isLoggedIn = useIsLoggedIn();

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <Link href={`/products/${product.slug}`}>
        <div className="relative aspect-4/3 bg-gray-100">
          {isOutOfStock && (
            <span className="absolute left-2 top-2 z-10 rounded bg-red-600 px-2 py-1 text-xs font-bold text-white shadow">
              Out of Stock
            </span>
          )}
          <img
            src={product.images?.[0]?.image}
            alt={product.productName}
            sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </div>

        <div className="p-4">
          <h3 className="text-sm text-gray-800 mb-2 line-clamp-2 h-10">
            {product.productName}
          </h3>

          <div className="flex items-center gap-1 mb-2">
            {RenderStars(rating)}
            <span className="text-xs text-gray-600 ml-1">({rating})</span>
          </div>
          <div className="flex items-center gap-2 mb-2">
            {isLoggedIn ? (
              <span className="text-lg font-semibold text-orange-600">
                Rs. {product.mrpRate}
              </span>
            ) : (
              <LoginToSeePrice />
            )}
          </div>
        </div></Link>
    </div>
  );
};