import Image from "next/image";
import ZoomImage from "../../../UI/ImageZoom";
import MobileImageSlider from "./MobileImageSlider";

interface ImageGalleryProps {
  images: string[];
  selectedImage: number;
  onImageSelect: (index: number) => void;
}

export default function ImageGallery({
  images,
  selectedImage,
  onImageSelect,
}: ImageGalleryProps) {
  return (
    <>
      {/* Desktop View - Thumbnails + Main Image */}
      <div className="hidden md:flex gap-4">
        {/* Left Thumbnails */}
        <div className="flex flex-col gap-3">
          {images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => onImageSelect(idx)}
              className={`w-20 h-20 border-2 rounded-lg overflow-hidden transition
                ${
                  selectedImage === idx
                    ? "border-orange-500"
                    : "border-gray-100 hover:border-orange-300"
                }`}
            >
              <img
                src={img}
                alt={`Thumbnail ${idx + 1}`}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>

        {/* Main Image */}
        <div className="flex-1 aspect-4/3 rounded-lg overflow-hidden">
          <ZoomImage src={images[selectedImage] || "/no-image.png"} alt="Product" />
        </div>
      </div>

      {/* Mobile View - Swipeable Slider */}
      <MobileImageSlider
        images={images}
        selectedImage={selectedImage}
        onImageSelect={onImageSelect}
      />
    </>
  );
}