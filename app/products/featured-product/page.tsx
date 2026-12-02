'use client'

import ProductSliderSkeleton from "../../src/components/UI/ProductSliderSkeleton";
import { FETCHER } from "../../server-action/api";
import { IProduct } from "../../src/types/global.types";
import { useEffect, useMemo, useState } from "react";
import { ProductPageComponent } from "../../src/components/features/Product/ProductPageComponent";

export default function Page() {
    const [products, setProducts] = useState<IProduct[]>([]);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        const loadData = async () => {
            try {
                const [prodRes] = await Promise.all([
                    FETCHER<any>("product"),
                ]);

                setProducts(prodRes?.data?.products || []);
            } catch (error) {
                console.error("Home page fetch failed:", error);
            } finally {
                setLoading(false);
            }
        };

        loadData();
    }, []);


    const filterProduct = useMemo(
        () => products.filter(p => p.differenciator === "Featured"),
        [products]
    );


    return (
        <div>
            {loading ? <ProductSliderSkeleton /> : filterProduct.length > 0 && <ProductPageComponent products={filterProduct} title="Featured Product" />}

        </div>
    )
}