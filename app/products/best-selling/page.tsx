'use client'

import FeatureProducts from "@/app/src/components/features/Product/FeatureProducts";
import { useCallback, useEffect, useState } from "react";
import { FETCHER } from "../../server-action/api";
import ProductSliderSkeleton from "../../src/components/UI/ProductSliderSkeleton";
import { IProduct } from "../../src/types/global.types";

export default function Page() {
    const [products, setProducts] = useState<IProduct[]>([]);
    const [loading, setLoading] = useState(true);
    const [featuredPage, setFeaturedPage] = useState(1);
    const [featuredTotal, setFeaturedTotal] = useState(0);
    const [loadingMore, setLoadingMore] = useState(false);
    const INITIAL_LIMIT = 20;
    const LOAD_MORE_LIMIT = 20;

    useEffect(() => {
        const loadData = async () => {
            try {
                const [prodRes] = await Promise.all([
                    FETCHER<any>(`product?page=1&limit=${INITIAL_LIMIT}&differenciator=Best Seller`),
                ]);
                setFeaturedPage(1);
                setProducts(prodRes?.data?.products || []);
                setFeaturedTotal(prodRes?.data?.pagination?.total || 0);
            } catch (error) {
                console.error("Home page fetch failed:", error);
            } finally {
                setLoading(false);
            }
        };

        loadData();
    }, []);


    const loadMore = useCallback(async () => {
        // check if we've already loaded all products
        if (products.length >= featuredTotal || loadingMore) return;

        try {
            setLoadingMore(true);
            const nextPage = featuredPage + 1;

            const res = await FETCHER<any>(
                `product?page=${nextPage}&limit=${LOAD_MORE_LIMIT}&differenciator=Best Seller`
            );
            const newProducts = res?.data?.products || [];

            setProducts((prev) => [...prev, ...newProducts]);
            setFeaturedPage(nextPage);

        } catch (error) {
            console.error("Home page fetch failed:", error);
        } finally {
            setLoadingMore(false);
        }
    }, [products.length, featuredTotal, loadingMore, featuredPage]);




    return (
        <div>
            {
                loading ? (
                    <ProductSliderSkeleton />
                ) : (
                    <FeatureProducts
                        products={products}
                        total={featuredTotal}
                        loadMore={loadMore}
                        loadingMore={loadingMore}
                        title="Best Sellers"
                    />
                )
            }
        </div>
    )
}