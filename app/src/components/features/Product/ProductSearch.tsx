"use client";

import { useEffect, useState } from "react";
import { FeaturedProductCard } from "./FeatureProducts";
import { useParams } from "next/navigation";
import { IProduct } from "../../../types/global.types";
import { FETCHER } from "../../../../server-action/api";

export default function ProductSearched() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const { search } = useParams();
  const [products, setProducts] = useState<IProduct[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const res = await FETCHER<any>(`product?search=${search}`);
        setProducts(res?.data?.products || []);
      } catch (error) {
        console.error("Product search failed:", error);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    if (search) {
      loadData();
    }
  }, [search]);

  return (
    <div className="bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-12">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-md md:text-3xl font-bold text-[#f85606] border-b-2 border-[#f85606] inline-block pb-2">
            Searched Products
          </h2>
        </div>

        {/* 🔄 Loading Skeleton */}
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="animate-pulse bg-white p-4 rounded shadow"
              >
                <div className="h-32 bg-gray-200 rounded mb-4"></div>
                <div className="h-4 bg-gray-200 rounded mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-2/3"></div>
              </div>
            ))}
          </div>
        )}

        {/* ❌ Product Not Found */}
        {!loading && products.length === 0 && (
          <div className="text-center py-20 text-gray-500">
            <p className="text-xl font-semibold">No products found 😕</p>
            <p className="text-sm mt-2">
              Try searching with a different keyword.
            </p>
          </div>
        )}

        {/* ✅ Products */}
        {!loading && products.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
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
      </div>
    </div>
  );
}
