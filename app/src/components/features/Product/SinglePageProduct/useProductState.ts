import { useEffect, useState } from "react";
import { IProduct } from "../../../../types/global.types";

export function useProductState(product: IProduct | null) {
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(0);
  const [selectedImage, setSelectedImage] = useState(0);
  const [activeTab, setActiveTab] =
    useState<"description" | "review">("description");

  /* 1️⃣ On product load */
  useEffect(() => {
    if (!product) return;

    setQuantity(product.minimumOrderQuantity || 1);

    if (product.images?.length) {
      setSelectedColorIndex(0);
      setSelectedImage(0);
      setSelectedSize(product.images[0].sizesAvailable?.[0] || null);
    }
  }, [product]);

  /* 2️⃣ When color changes */
  useEffect(() => {
    if (!product?.images?.[selectedColorIndex]) return;

    // update image for selected color
    setSelectedImage(selectedColorIndex);

    // reset size based on color
    setSelectedSize(
      product.images[selectedColorIndex].sizesAvailable?.[0] || null
    );
  }, [selectedColorIndex, product]);

  return {
    selectedColorIndex,
    setSelectedColorIndex,
    selectedSize,
    setSelectedSize,
    quantity,
    setQuantity,
    selectedImage,
    setSelectedImage,
    activeTab,
    setActiveTab,
  };
}
