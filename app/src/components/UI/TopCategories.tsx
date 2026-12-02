"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ICategory } from "../../types/global.types";

export default function TopCategories({
  category = [],
  title = "Top Categories",
  variant = "grid",
}: {
  category?: ICategory[],
  title?: string,
  variant?: "grid" | "slider",
}) {
  const isSlider = variant === "slider";
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const updateArrows = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    if (!isSlider) return;
    const el = trackRef.current;
    if (!el) return;
    const frame = requestAnimationFrame(updateArrows);
    el.addEventListener("scroll", updateArrows, { passive: true });
    window.addEventListener("resize", updateArrows);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("scroll", updateArrows);
      window.removeEventListener("resize", updateArrows);
    };
  }, [isSlider, category.length, updateArrows]);

  const scrollByPage = (direction: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: "smooth" });
  };

  const arrowClass =
    "flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-gray-300 bg-white text-gray-700 shadow-sm transition hover:border-[#f85606] hover:bg-[#f85606] hover:text-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-gray-300 disabled:hover:bg-white disabled:hover:text-gray-700";

  return (
    <section className="max-w-5xl md:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* HEADER */}
      <div className="mb-6 sm:mb-8 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-semibold text-[#f85606]">
            {title}
          </h2>
          <div className="h-1 w-20 bg-[#f85606] mt-2 rounded" />
        </div>

        {isSlider && category.length > 0 && (
          <div className="flex gap-2 self-end sm:self-auto">
            <button
              type="button"
              onClick={() => scrollByPage(-1)}
              disabled={!canPrev}
              className={arrowClass}
              aria-label="Previous categories"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => scrollByPage(1)}
              disabled={!canNext}
              className={arrowClass}
              aria-label="Next categories"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        )}
      </div>

      {/* GRID */}
      <div
        ref={trackRef}
        className={
          isSlider
            ? "flex gap-3 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            : "grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8"
        }
      >
        {category?.map((cat, index) => (
          <Link
            href={`/category/${cat.slug}`}
            key={cat._id || `${cat.slug}-${index}`}
            className={`
              group flex flex-col items-center justify-center 
              p-3 sm:p-4 
              border border-gray-200 rounded-lg
              hover:shadow-lg hover:z-10 bg-white 
              transition-all duration-200 gap-2
              ${isSlider ? "w-36 shrink-0 snap-start sm:w-40" : ""}
            `}
          >
            {/* IMAGE */}
            <div className="w-24 h-24 sm:w-20 sm:h-20 flex items-center justify-center mb-2 sm:mb-3 relative">
              {cat.logo ? (
                <img
                  src={cat.logo}
                  alt={cat.name}
                  className="object-contain group-hover:scale-110 transition-transform duration-200"
                />
              ) : (
                <div className="w-full h-full bg-gray-100 rounded-lg flex items-center justify-center">
                  <span className="text-gray-400 text-xs">No image</span>
                </div>
              )}
            </div>

            {/* NAME */}
            <p className="text-xs sm:text-sm text-center text-gray-700 leading-tight line-clamp-2 w-full px-1">
              {cat.name}
            </p>
          </Link>
        ))}
      </div>

    </section>
  );
}
