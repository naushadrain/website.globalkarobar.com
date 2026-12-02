"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ShoppingCart, Share2 } from "lucide-react";
import toast from "react-hot-toast";
import { GetRandomRating, RenderStars } from "@/app/src/utils/randomRating.utils";
import { IProduct } from "../../../types/global.types";
import { postPrivate } from "../../../../server-action/api";
import { privateRequest } from "../../../../server-action/request";
import { useCart } from "@/app/src/context/CartContext";
import { useIsLoggedIn } from "@/app/src/hooks/useIsLoggedIn";
import LoginToSeePrice from "../../UI/LoginToSeePrice";

export default function FeatureProducts({
  products,
  total,
  loadMore,
  loadingMore,
  title = "Just For You",
  gridCount = 6,
}: {
  products: IProduct[];
  total: number;
  loadMore: () => void;
  loadingMore: boolean;
  title?: string;
  gridCount?: number;
}) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const gridClasses: Record<number, string> = {
    4: "lg:grid-cols-4",
    5: "lg:grid-cols-5",
    6: "lg:grid-cols-6",
  };

  return (
    <div className="bg-gray-50 p-2 md:p-8">
      <div className="max-w-2xl lg:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl md:text-3xl font-bold text-[#f85606] mb-6">
          {title}
        </h2>

        {products.length === 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="animate-pulse bg-white p-3 rounded shadow">
                <div className="bg-gray-200 aspect-square mb-3 rounded" />
                <div className="h-4 bg-gray-200 mb-2 rounded" />
                <div className="h-4 bg-gray-200 w-1/2 rounded" />
              </div>
            ))}
          </div>
        ) : (
          <div
            className={`grid grid-cols-2 md:grid-cols-3 ${
              gridClasses[gridCount] || "lg:grid-cols-6"
            } gap-3`}
          >
            {products.map((product) => (
              <FeaturedProductCard
                key={product._id}
                product={product}
                hoveredId={hoveredId}
                setHoveredId={setHoveredId}
              />
            ))}
          </div>
        )}

        {products.length === 0 && (
          <div className="text-center py-10 text-gray-500">
            No products found 😕
          </div>
        )}

        {products.length < total && (
          <div className="flex justify-center mt-6">
            <button
              onClick={loadMore}
              disabled={loadingMore}
              className="px-8 py-3 bg-[#f85606] text-white rounded-md hover:bg-[#e24e05] transition disabled:opacity-50"
            >
              {loadingMore ? "Loading..." : "Load More"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export function FeaturedProductCard({
  product,
  hoveredId,
  setHoveredId,
}: {
  product: IProduct;
  hoveredId: string | null;
  setHoveredId: (id: string | null) => void;
}) {
  const [added, setAdded] = useState(false);
  const [adding, setAdding] = useState(false);
  const { refreshCart } = useCart();

  const rating = useMemo(
    () => product?.rating || GetRandomRating(product._id),
    [product._id, product?.rating]
  );

  const mrp = Number(product.mrpRate || 0);
  const offerPercentage = Number(product.offer ?? 0);

  const discountedPrice =
    product.priceAfterOffer ??
    (offerPercentage > 0
      ? Math.round(mrp - (mrp * offerPercentage) / 100)
      : mrp);

  const finalPrice = offerPercentage > 0 ? discountedPrice : mrp;
  const isOutOfStock = Number(product.stockCount) <= 0;
  const isLoggedIn = useIsLoggedIn();

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (adding || isOutOfStock) return;

    if (!localStorage.getItem("customer_token")) {
      toast.error("Please login to add products to your cart");
      return;
    }

    try {
      setAdding(true);

      // Block adding the same product twice from the card
      const cartRes = await privateRequest.get("mycart").catch(() => null);
      const alreadyInCart = cartRes?.data?.data?.productList?.some(
        (item: any) => String(item?.product?._id ?? item?.product) === String(product._id)
      );
      if (alreadyInCart) {
        toast.error("This product is already in your cart", {
          style: { background: "#dc2626", color: "#fff" },
          iconTheme: { primary: "#fff", secondary: "#dc2626" },
        });
        return;
      }

      const quantity = Number(product.minimumOrderQuantity) || 1;
      const purchaseRate = Number(product.mrpRate) || 0;

      await postPrivate("/cart", {
        productList: [
          {
            product: product._id,
            quantity,
            purchaseRate,
            totalAmount: quantity * purchaseRate,
          },
        ],
      });
      await refreshCart();
      setAdded(true);
      toast.success("Added to cart");

      setTimeout(() => {
        setAdded(false);
      }, 1500);
    } catch (error: any) {
      console.error("Add to cart failed:", error?.response?.data || error);

      if (error?.response?.status !== 401) {
        toast.error(error?.response?.data?.message || "Failed to add to cart");
      }
    } finally {
      setAdding(false);
    }
  };

  const handleShare = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const productUrl =
      typeof window !== "undefined"
        ? `${window.location.origin}/products/${product.slug}`
        : `/products/${product.slug}`;

    try {
      if (navigator.share) {
        await navigator.share({
          title: product.productName,
          text: product.productName,
          url: productUrl,
        });
      } else {
        await navigator.clipboard.writeText(productUrl);
        toast.success("Product link copied");
      }
    } catch (error) {
      console.error("Share failed:", error);
    }
  };

  return (
    <Link href={`/products/${product.slug}`}>
      <div
        className="bg-white rounded-md hover:border-orange-400 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 flex flex-col h-full group"
        onMouseEnter={() => setHoveredId(product._id)}
        onMouseLeave={() => setHoveredId(null)}
      >
        <div className="relative aspect-square w-full overflow-hidden bg-gray-100">
          <div className="absolute top-2 left-2 z-10 flex flex-col items-start gap-1">
            {offerPercentage > 0 && (
              <span className="bg-[#f85606] text-white text-xs font-bold px-2 py-1 rounded shadow">
                {offerPercentage}% OFF
              </span>
            )}
            {isOutOfStock && (
              <span className="bg-red-600 text-white text-xs font-bold px-2 py-1 rounded shadow">
                Out of Stock
              </span>
            )}
          </div>

          <img
            src={product.images?.[0]?.image || "/placeholder.png"}
            alt={product.productName}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />

          <div className="absolute right-2 top-2 flex flex-col gap-2 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition">
            <button
              onClick={handleAddToCart}
              disabled={adding || isOutOfStock}
              title={isOutOfStock ? "Out of stock" : "Add to cart"}
              className="bg-[#1B57A7] text-white p-2 rounded-full shadow hover:bg-[#f85606] transition disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-[#1B57A7]"
            >
              {adding ? (
                <span className="text-xs">...</span>
              ) : added ? (
                "✓"
              ) : (
                <ShoppingCart size={16} />
              )}
            </button>

            <button
              onClick={handleShare}
              title="Share"
              className="bg-[#1B57A7] text-white p-2 rounded-full shadow hover:bg-[#f85606] transition"
            >
              <Share2 size={16} />
            </button>
          </div>
        </div>

        <div className="p-3 flex flex-col flex-grow">
          <h3 className="text-gray-800 font-semibold text-sm md:text-base line-clamp-2 mb-1">
            {product.productName}
          </h3>

          {isLoggedIn ? (
            <div className="flex items-center gap-2 flex-wrap">
              {offerPercentage > 0 && (
                <span className="line-through text-gray-400 text-sm">
                  Rs.{mrp.toLocaleString()}
                </span>
              )}
              <span className="text-[#f85606] font-bold text-lg">
                Rs.{Number(finalPrice).toLocaleString()}
              </span>
            </div>
          ) : (
            <LoginToSeePrice className="my-1" />
          )}

          <p className="text-xs text-gray-500 mb-1">
            MOQ: {product?.minimumOrderQuantity}
          </p>

          <div className="flex items-center gap-1 mt-auto">
            {RenderStars(rating)}
            <span className="text-xs text-gray-500">({rating})</span>
          </div>
        </div>
      </div>
    </Link>
  );
}