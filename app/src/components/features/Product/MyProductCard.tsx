"use client";


import { IProduct } from "@/app/src/types/global.types";
import { useState } from "react";
import { FeaturedProductCard } from "./FeatureProducts";
import Link from "next/link";


export default function MyProductCard({
    products,
    title = "Just For You",
    link
}: {
    products: IProduct[];
    title?: string;
    link: string;
}) {
    const [hoveredId, setHoveredId] = useState<string | null>(null);
    return (
        <div className="bg-gray-50 p-2 md:p-8">
            <div className=" max-w-2xl lg:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between gap-4 items-center mb-6 sm:mb-8 ">
                    <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-[#f85606] border-b-2 border-[#f85606] inline-block pb-2">
                        {title}
                    </h2>
                    <div className="">
                        <Link href={link} className="px-4 sm:px-6 py-1.5 sm:py-2 border-2 border-gray-300 rounded-lg text-gray-700 hover:border-[#f85606] hover:text-[#f85606] transition-colors text-sm sm:text-base flex-1 sm:flex-none">
                            View All
                        </Link>
                    </div>
                </div>
                <div className={`grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 `}>
                    {products.map((product) => (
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
    );
}