"use client";

import { ICategory } from "@/app/src/types/global.types";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useRef, useState, useEffect } from "react";

interface CategorySliderProps {
    categories: ICategory[];
}

export function CategorySlider({ categories }: CategorySliderProps) {
    const { slug } = useParams();
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const [showLeftArrow, setShowLeftArrow] = useState(false);
    const [showRightArrow, setShowRightArrow] = useState(false);

    const checkScroll = () => {
        const container = scrollContainerRef.current;
        if (!container) return;

        setShowLeftArrow(container.scrollLeft > 0);
        setShowRightArrow(
            container.scrollLeft < container.scrollWidth - container.clientWidth - 10
        );
    };

    useEffect(() => {
        checkScroll();
        window.addEventListener("resize", checkScroll);
        return () => window.removeEventListener("resize", checkScroll);
    }, []);

    const scroll = (direction: "left" | "right") => {
        const container = scrollContainerRef.current;
        if (!container) return;

        const scrollAmount = 200;
        const newScrollLeft =
            direction === "left"
                ? container.scrollLeft - scrollAmount
                : container.scrollLeft + scrollAmount;

        container.scrollTo({
            left: newScrollLeft,
            behavior: "smooth",
        });
    };

    return (
        <div className="relative bg-white rounded-lg shadow-sm border border-gray-200 py-4">
            {/* Left Arrow */}
            {showLeftArrow && (
                <button
                    onClick={() => scroll("left")}
                    className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg rounded-full p-2 ml-2 hover:bg-gray-50 transition-colors"
                    aria-label="Scroll left"
                >
                    <svg
                        className="w-5 h-5 text-gray-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M15 19l-7-7 7-7"
                        />
                    </svg>
                </button>
            )}

            {/* Scrollable Container */}
            <div
                ref={scrollContainerRef}
                onScroll={checkScroll}
                className="flex gap-4 overflow-x-auto scrollbar-hide px-4 scroll-smooth"
                style={{
                    scrollbarWidth: "none",
                    msOverflowStyle: "none",
                }}
            >
                {categories.map((category) => {
                    const isActive = slug === category.slug;
                    return (
                        <Link
                            key={category._id}
                            href={`/category/${category.slug}`}
                            className="shrink-0"
                        >
                            <div
                                className={`flex flex-col items-center gap-2 min-w-20 transition-all ${
                                    isActive ? "opacity-100" : "opacity-70 hover:opacity-100"
                                }`}
                            >
                                {/* Icon Circle */}
                                <div
                                    className={`w-16 h-16 rounded-full flex items-center justify-center transition-all ${
                                        isActive
                                            ? "border border-orange-500 bg-gray-50"
                                            : "bg-orange-50 hover:bg-orange-100"
                                    }`}
                                >
                                    {category.logo ? (
                                        <img
                                            src={category.logo}
                                            alt={category.name}
                                            className={`w-8 h-8 object-contain `}
                                        />
                                    ) : (
                                        <span
                                            className={`text-2xl ${
                                                isActive ? "text-white" : "text-orange-500"
                                            }`}
                                        >
                                            📦
                                        </span>
                                    )}
                                </div>
                                {/* Category Name */}
                                <span
                                    className={`text-xs font-medium text-center line-clamp-2 ${
                                        isActive ? "text-orange-600" : "text-gray-700"
                                    }`}
                                >
                                    {category.name}
                                </span>
                            </div>
                        </Link>
                    );
                })}
            </div>

            {/* Right Arrow */}
            {showRightArrow && (
                <button
                    onClick={() => scroll("right")}
                    className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-gray-50 shadow-lg rounded-full p-2 mr-2 hover:bg-gray-50 transition-colors"
                    aria-label="Scroll right"
                >
                    <svg
                        className="w-5 h-5 text-gray-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 5l7 7-7 7"
                        />
                    </svg>
                </button>
            )}

            {/* CSS to hide scrollbar */}
            <style jsx>{`
                .scrollbar-hide::-webkit-scrollbar {
                    display: none;
                }
            `}</style>
        </div>
    );
}