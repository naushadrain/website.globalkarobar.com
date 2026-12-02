import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import { useSwipe } from "./useSwipe";

interface MobileImageSliderProps {
  images: string[];
  selectedImage: number;
  onImageSelect: (index: number) => void;
}

export default function MobileImageSlider({
  images,
  selectedImage,
  onImageSelect,
}: MobileImageSliderProps) {
  const sliderRef = useRef<HTMLDivElement>(null);
  const { handleTouchStart, handleTouchMove, handleTouchEnd } = useSwipe({
    onSwipeLeft: () => {
      if (selectedImage < images.length - 1) {
        onImageSelect(selectedImage + 1);
      }
    },
    onSwipeRight: () => {
      if (selectedImage > 0) {
        onImageSelect(selectedImage - 1);
      }
    },
  });

  const goToPrevImage = () => {
    if (selectedImage > 0) {
      onImageSelect(selectedImage - 1);
    }
  };

  const goToNextImage = () => {
    if (selectedImage < images.length - 1) {
      onImageSelect(selectedImage + 1);
    }
  };

  return (
    <div className="md:hidden relative">
      <div
        ref={sliderRef}
        className="relative aspect-square bg-gray-100 rounded-lg overflow-hidden"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <img
          src={images[selectedImage] || "/no-image.png"}
          alt="Product"
          className="object-cover"
        />

        {/* Navigation Arrows */}
        {selectedImage > 0 && (
          <button
            onClick={goToPrevImage}
            className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-lg transition"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-6 h-6 text-gray-800" />
          </button>
        )}

        {selectedImage < images.length - 1 && (
          <button
            onClick={goToNextImage}
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-lg transition"
            aria-label="Next image"
          >
            <ChevronRight className="w-6 h-6 text-gray-800" />
          </button>
        )}

        {/* Image Counter */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/60 text-white px-3 py-1 rounded-full text-sm">
          {selectedImage + 1} / {images.length}
        </div>
      </div>

      {/* Thumbnail Dots Indicator */}
      <div className="flex justify-center gap-2 mt-4">
        {images.map((_, idx) => (
          <button
            key={idx}
            onClick={() => onImageSelect(idx)}
            className={`w-2 h-2 rounded-full transition-all
              ${selectedImage === idx ? "bg-orange-500 w-6" : "bg-gray-300"}`}
            aria-label={`Go to image ${idx + 1}`}
          />
        ))}
      </div>

      {/* Mobile Thumbnail Strip */}
      <div className="flex gap-2 mt-4 overflow-x-auto pb-2 scrollbar-hide">
        {images.map((img, idx) => (
          <button
            key={idx}
            onClick={() => onImageSelect(idx)}
            className={`flex-shrink-0 w-16 h-16 border-2 rounded-lg overflow-hidden transition
              ${
                selectedImage === idx
                  ? "border-orange-500"
                  : "border-gray-200"
              }`}
          >
            <Image
              src={img}
              alt={`Thumbnail ${idx + 1}`}
              width={64}
              height={64}
              className="w-full h-full object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
}