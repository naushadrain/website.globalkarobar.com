
"use client";

import FeatureProducts from "@/app/src/components/features/Product/FeatureProducts";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { FETCHER } from "../../server-action/api";

export default function Page() {
    const { slug } = useParams();
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadProducts = async () => {
            try {
                setLoading(true);
                const res = await FETCHER<any>(`productbycatslug/${slug}`);
                setProducts(res?.data?.products || []);
            } catch (e) {
                console.error(e);
            } finally {
                setLoading(false);
            }
        };

        loadProducts();
    }, [slug]);

    return (
        <>
            {!loading && products.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 sm:py-24 px-4">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 mb-4 rounded-full bg-orange-50 flex items-center justify-center text-2xl sm:text-3xl">
                        🛒
                    </div>
                    <h3 className="text-lg sm:text-xl font-semibold text-gray-700 text-center">
                        No products available
                    </h3>
                    <p className="text-gray-500 mt-2 text-sm text-center max-w-md">
                        This category doesn&apos;t have products yet.
                    </p>
                </div>
            ) : (
                <div className="bg-gray-50 w-full">
                    <FeatureProducts
                        products={products}
                        total={0}
                        loadMore={() => {}}
                        loadingMore={false}
                        title={"Products"}
                        gridCount={4}
                    />
                </div>
            )}
        </>
    );
}