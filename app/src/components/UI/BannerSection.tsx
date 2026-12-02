"use client";

import React from "react";
import { IBanner } from "../../types/global.types";
import Image from "next/image";
import { ChevronLeft } from "lucide-react";
export default function BannerSlider({ banners = [] }: { banners: IBanner[] }) {
    const [currentSlide, setCurrentSlide] = React.useState(0);
    const [isPaused, setIsPaused] = React.useState(false);

    React.useEffect(() => {
        if (!banners.length || isPaused) return;

        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % banners.length);
        }, 5500);

        return () => clearInterval(timer);
    }, [banners.length, isPaused]);

    const prevSlide = () => {
        setCurrentSlide((prev) =>
            prev === 0 ? banners.length - 1 : prev - 1
        );
    };

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % banners.length);
    };

    return (
        <section
            className="
    relative bg-gray-50 w-full overflow-hidden
    h-[22vh] sm:h-[45vh] md:h-[55vh] lg:h-[60vh] xl:h-[60vh] 2xl:h-[40vh]
    max-h-[600px]
  "
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
        >

            {/* Slider */}
            <div className="w-full h-full">
                <div
                    className="flex h-full transition-transform duration-700 ease-in-out"
                    style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                >
                    {banners.map((slide, index) => (
                        <div key={index} className="relative min-w-full h-full">
                            {slide?.imageUrl && (
                                <img
                                    src={slide.imageUrl}
                                    alt={slide.title}
                                    className="w-full h-full bg-gray-50 object-fit"
                                />


                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* Left Arrow */}
            {banners.length > 1 && (
                <button
                    onClick={prevSlide}
                    className="
            absolute left-3 top-1/2 -translate-y-1/2 z-10
            bg-black/40 hover:bg-black/60 text-white
            h-10 w-10 sm:h-12 sm:w-12 rounded-full
            flex items-center justify-center
            transition
          "
                    aria-label="Previous slide"
                >
                    <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
                </button>
            )}

            {/* Right Arrow */}
            {banners.length > 1 && (
                <button
                    onClick={nextSlide}
                    className="
            absolute right-3 top-1/2 -translate-y-1/2 z-10
            bg-black/40 hover:bg-black/60 text-white
            h-10 w-10 sm:h-12 sm:w-12 rounded-full
            flex items-center justify-center
            transition
          "
                    aria-label="Next slide"
                >
                    <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 rotate-180" />
                </button>
            )}

            {/* Bottom Indicators */}
            {banners.length > 1 && (
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
                    {banners.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentSlide(index)}
                            className={`h-2.5 w-2.5 rounded-full transition-all ${currentSlide === index
                                ? "bg-white scale-110"
                                : "bg-white/50 hover:bg-white"
                                }`}
                            aria-label={`Go to slide ${index + 1}`}
                        />
                    ))}
                </div>
            )}
        </section>
    );
}
