"use client"

import { useState } from "react";
import { FeaturedProductCard } from "../FeatureProducts"
import { IProduct } from "@/app/src/types/global.types";


export const RelatedProduct = ({ products = [] }: { products: IProduct[] | null}) => {
 const [hoveredId, setHoveredId] = useState<string | null>(null);

    return (
        <div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {products?.map((product) => (
                    <FeaturedProductCard
                        key={product._id}
                        product={product}
                        hoveredId={hoveredId}
                        setHoveredId={setHoveredId}
                    />
                ))}
            </div>
        </div>
    )
}