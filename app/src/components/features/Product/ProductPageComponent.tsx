import { useState } from "react";
import { IProduct } from "../../../types/global.types";
import { FeaturedProductCard } from "./FeatureProducts";



export const ProductPageComponent = ({ products = [], title }: { products: IProduct[], title?: string }) => {
   const [hoveredId, setHoveredId] = useState<string | null>(null);

    return (
        <div className=" bg-gray-50 p-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center mb-8">
                    <h2 className="text-md md:text-3xl font-bold text-[#f85606] border-b-2 border-[#f85606] inline-block pb-2">{title}</h2>
                </div>
                <div
                    className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
                >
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
        </div>
    )
}