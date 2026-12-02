'use client'

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import { IProduct } from "../../../types/global.types";
import Link from "next/link";

export default function NewArrival({ products = [] }: { products?: IProduct[] }) {
    const [hoveredId, setHoveredId] = useState(null);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isTransitioning, setIsTransitioning] = useState(true);
    const [itemsVisible, setItemsVisible] = useState(5);


    useEffect(() => {
        const updateItemsVisible = () => {
            if (window.innerWidth < 640) {
                setItemsVisible(1);
            } else if (window.innerWidth < 768) {
                setItemsVisible(2);
            } else if (window.innerWidth < 1024) {
                setItemsVisible(3);
            } else if (window.innerWidth < 1280) {
                setItemsVisible(4);
            } else {
                setItemsVisible(5);
            }
        };

        updateItemsVisible();
        window.addEventListener('resize', updateItemsVisible);

        return () => window.removeEventListener('resize', updateItemsVisible);
    }, []);

    const extendedProducts = [
        // ...products.slice(-itemsVisible),
        ...products,
        ...products.slice(0, itemsVisible)
    ];


    const handlePrev = () => {
        setIsTransitioning(true);
        setCurrentIndex((prev) => prev - 1);
    };

    const handleNext = () => {
        setIsTransitioning(true);
        setCurrentIndex((prev) => prev + 1);
    };

    // Handle infinite loop reset
    useEffect(() => {
        if (currentIndex === 0) {
            setTimeout(() => {
                setIsTransitioning(false);
                setCurrentIndex(products.length);
            }, 500);
        } else if (currentIndex === products.length + itemsVisible) {
            setTimeout(() => {
                setIsTransitioning(false);
                setCurrentIndex(itemsVisible);
            }, 500);
        }
    }, [currentIndex, itemsVisible]);

    const showControls = products.length > itemsVisible;

    return (
        <div className="bg-gray-50 p-4 sm:p-6 lg:p-8">
            <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-8">
                <div className="flex justify-between gap-4 items-center mb-6 sm:mb-8 ">
                    <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-[#f85606] border-b-2 border-[#f85606] inline-block pb-2">
                        New Arrivals
                    </h2>
                    <div className="">
                        <Link href="/products/new-arrival" className="px-4 sm:px-6 py-1.5 sm:py-2 border-2 border-gray-300 rounded-lg text-gray-700 hover:border-[#f85606] hover:text-[#f85606] transition-colors text-sm sm:text-base flex-1 sm:flex-none">
                            View All
                        </Link>
                    </div>
                </div>

                <div
                    className="relative"
                >
                    {showControls && (
                        <button
                            onClick={handlePrev}
                            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 sm:-translate-x-4 z-10 bg-white rounded-full p-2 sm:p-3 shadow-lg hover:bg-gray-100 transition-colors"
                        >
                            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-gray-600" />
                        </button>
                    )}

                    {showControls && (
                        <button
                            onClick={handleNext}
                            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 sm:translate-x-4 z-10 bg-white rounded-full p-2 sm:p-3 shadow-lg hover:bg-gray-100 transition-colors"
                        >
                            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-gray-600" />
                        </button>
                    )}

                    <div className="overflow-hidden px-4 sm:px-0">
                        <div
                            className="flex transition-transform duration-500  "
                            style={{
                                transform: `translateX(-${currentIndex * (100 / itemsVisible)}%)`,
                                transition: isTransitioning ? 'transform 500ms ease-in-out' : 'none',
                            }}
                        >
                            {extendedProducts?.map((product, index) => (
                                <ProductCard
                                    key={`${product._id}-${index}`}
                                    product={product}
                                    hoveredId={hoveredId}
                                    setHoveredId={setHoveredId}
                                    itemsVisible={itemsVisible}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}