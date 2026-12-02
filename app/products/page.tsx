"use client";

import { useEffect, useState } from "react";
import { IProduct } from "../src/types/global.types";
import { FETCHER } from "../server-action/api";
import ProductSliderSkeleton from "../src/components/UI/ProductSliderSkeleton";
import FeatureProducts from "../src/components/features/Product/FeatureProducts";

export default function Home() {
  const [products, setProducts] = useState<IProduct[]>([]);
  const [loading, setLoading] = useState(true);

  const [page, setPage] = useState(1);
  const [limit] = useState(30);
  const [total, setTotal] = useState(0);
  const [loadingMore, setLoadingMore] = useState(false);

  useEffect(() => {
    loadInitial();
  }, []);

  const loadInitial = async () => {
    try {
      const [prodRes] = await Promise.all([
        FETCHER<any>(`product?page=1&limit=${limit}`),
      ]);
      setProducts(prodRes?.data?.products || []);
      setTotal(prodRes?.data?.pagination?.total || 0);
    } catch (err) {
      console.error("Home load error", err);
    } finally {
      setLoading(false);
    }
  };

  const loadMore = async () => {
    if (products.length >= total) return;

    try {
      setLoadingMore(true);
      const nextPage = page + 1;

      const res = await FETCHER<any>(`product?page=${nextPage}&limit=${limit}`);

      const newProducts = res?.data?.products || [];

      setProducts((prev) => [...prev, ...newProducts]);
      setPage(nextPage);
    } catch (err) {
      console.error("Load more error", err);
    } finally {
      setLoadingMore(false);
    }
  };

  return (
    <div className="bg-gray-50">

      {loading ? (
        <ProductSliderSkeleton />
      ) : (
        <FeatureProducts
          products={products}
          total={total}
          loadMore={loadMore}
          loadingMore={loadingMore}
          title={"All Products"}
        />
      )}
    </div>
  );
}
