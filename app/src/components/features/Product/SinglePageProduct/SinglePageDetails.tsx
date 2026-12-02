
// "use client";

// import { IProduct } from "../../../..//types/global.types";
// import { useParams, useRouter } from "next/navigation";
// import { useEffect, useState } from "react";
// import { useProductState } from "./useProductState";
// import { FETCHER } from "../../../../../server-action/api";
// import ProductDetailsSkeleton from "../ProductDetailsSkeleton";
// import ImageGallery from "./ImageGallery";
// import ProductInfo from "./ProductInfo";
// import ProductTabs from "./ProductTabs";
// import { useCart } from "../../../../context/CartContext";
// import { privateRequest } from "@/app/server-action/request";
// import toast from "react-hot-toast";
// import { RelatedProduct } from "./RelatedProduct";
// import { ProductReview } from "./ProductReview";

// export default function SinglePageDetails() {
//   const { slug } = useParams();
//   const router = useRouter();
//   const { refreshCart } = useCart();

//   const [loading, setLoading] = useState(false);
//   const [notFound, setNotFound] = useState(false);
//   const [product, setProduct] = useState<IProduct | null>(null);
//   const [review, setReview] = useState<any>(null);
//   const [relatedProduct, setRelatedProduct] = useState<IProduct[] | null>([]);
//   const [superId, setSuperId] = useState<string>("");

//   const {
//     selectedColorIndex,
//     selectedSize,
//     setSelectedSize,
//     quantity,
//     setQuantity,
//     selectedImage,
//     setSelectedImage,
//     activeTab,
//     setActiveTab,
//     setSelectedColorIndex,
//   } = useProductState(product);

//   useEffect(() => {
//     const loadData = async () => {
//       try {
//         setLoading(true);

//         // 1️⃣ Fetch product first
//         const resp: any = await FETCHER(`productbyslug/${slug}`);

//         if (!resp?.data?.result) {
//           setNotFound(true);
//           return;
//         }

//         setProduct(resp?.data?.result);
//         setReview(resp?.data?.reviewList);

//         // 2️⃣ Try fetching superid (optional)
//         try {
//           const superAdminRes = await privateRequest.get("superid");
//           setSuperId(superAdminRes?.data?.data);
//         } catch (error) {
//           console.warn("SuperId fetch failed (ignored):", error);
//           // ❌ Do nothing
//           // No redirect
//           // No notFound
//         }

//       } catch (error) {
//         console.error("Product fetch failed:", error);
//         setNotFound(true);
//       } finally {
//         setLoading(false);
//       }
//     };

//     if (slug) {
//       loadData();
//     }
//   }, [slug]);

//   useEffect(() => {
//     const loadRelatedProduct = async () => {
//       try {
//         const res = await FETCHER<any>(`product?category=${product?.category?._id}`);
//         setRelatedProduct(res?.data?.products || []);
//       } catch (error) {
//         console.error("Related product fetch failed:", error);
//       }
//     }

//     if (product) {
//       loadRelatedProduct();
//     }
//   }, [product]);

//   useEffect(() => {
//     if (notFound) {
//       router.replace("/");
//     }
//   }, [notFound, router]);

//   if (loading) {
//     return <ProductDetailsSkeleton />;
//   }

//   if (notFound) {
//     return null;
//   }

//   const productImages = product?.images?.map((i) => i.image) || ["/no-image.png"];
//   const selectedColor = product?.images?.[selectedColorIndex];


//   const handleAddToCart = async () => {
//     if ( product && product?.stockCount <= product?.minimumOrderQuantity) {
//       toast.error("Product is out of stock");
//       return;
//     }
//     try {
//       let cart = null;
//       let cartItems = [];

//       const price =
//         product?.offer
//           ? product?.priceAfterOffer
//           : product?.mrpRate ?? 0;
//       // 1️⃣ Try to get cart
//       try {
//         const cartRes = await privateRequest.get("mycart");
//         cart = cartRes?.data?.data;
//         cartItems = cart?.productList || [];
//       } catch (err: any) {
//         // Cart not found → this is OK
//         if (err?.response?.data?.message !== "Cart not found") {
//           throw err; // real error
//         }
//       }

//       // 2️⃣ If cart exists, check for same item
//       const existingItem = cartItems.find((item: any) =>
//         item?.product?._id === product?._id &&
//         item.size === selectedSize &&
//         item.color === selectedColor?.code
//       );

//       // 3️⃣ Update existing cart item
//       if (cart && existingItem) {
//         const newQty = (existingItem.quantity ?? 0) + quantity;

//         // Build full updated cart list
//         const updatedProductList = cartItems.map((item: any) => {
//           if (
//             item?.product?._id === product?._id &&
//             item.size === selectedSize &&
//             item.color === selectedColor?.code
//           ) {
//             return {
//               product: item?.product?._id,
//               size: selectedSize,
//               color: selectedColor?.code,
//               quantity: newQty,
//               purchaseRate: price,
//               totalAmount: newQty * (price || 1)
//             };
//           }

//           return {
//             product: item?.product?._id,
//             size: item.size,
//             color: item.color,
//             quantity: item.quantity,
//             purchaseRate: item.purchaseRate,
//             totalAmount: item.totalAmount
//           };
//         });

//         await privateRequest.patch(`cart/${cart._id}`, {
//           productList: updatedProductList
//         });
//         toast.success("Cart updated");
//       }
//       else {
//         // 4️⃣ Create cart OR add first item
//         await privateRequest.post("cart", {
//           productList: [
//             {
//               product: product?._id,
//               quantity,
//               size: selectedSize,
//               color: selectedColor?.code,
//               purchaseRate: price,
//               totalAmount: (price || 1) * quantity
//             }
//           ]
//         });

//         toast.success("Added to cart");
//       }

//       refreshCart();

//     } catch (error) {
//       console.error(error, "error adding to cart");
//     }
//   };

//   const handleBuyNow = async () => {
//     try {
//       router.push(`/buy-now/${product?._id}/${quantity}`);
//     } catch (error) {
//       console.error(error);
//     }
//   };

//   const colors = product?.images || [];


//   return (
//     <div className="max-w-7xl bg-gray-50 mx-auto p-4 md:p-8">
//       <div className="grid md:grid-cols-2 gap-8">
//         <ImageGallery
//           images={productImages}
//           selectedImage={selectedImage}
//           onImageSelect={setSelectedImage}
//         />

//         <ProductInfo
//           product={product}
//           colors={colors}
//           selectedColorIndex={selectedColorIndex}
//           onColorSelect={setSelectedColorIndex}
//           selectedColor={selectedColor}
//           selectedSize={selectedSize}
//           quantity={quantity}
//           onSizeSelect={setSelectedSize}
//           onQuantityChange={setQuantity}
//           onAddToCart={handleAddToCart}
//           handleBuy={handleBuyNow}
//           superId={superId}
//         />
//       </div>

//       <ProductTabs
//         product={product}
//         activeTab={activeTab}
//         onTabChange={setActiveTab}
//       />
//       {/* Review */}

//       <div className="py-4">
//         <h2 className="text-3xl font-bold text-[#f85606] mb-6">Reviews</h2>
//         <div className="space-y-4">
//           {review?.map((review: any) => (
//             <ProductReview
//               key={review._id}
//               comment={review.comment}
//               reviewerRating={review.reviewerRating}
//               fullName={review?.createdBy?.commonInfo?.personalInfo?.fullName}
//             />
//           ))}
//         </div>
//       </div>

//       <div className="py-4">
//         <h2 className="text-3xl font-bold text-[#f85606] mb-6">
//           Related Products
//         </h2>

//         <div className="">
//           <RelatedProduct products={relatedProduct} />
//         </div>
//       </div>
//     </div>
//   );
// }

"use client";

import { IProduct } from "../../../..//types/global.types";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState, useCallback, useMemo } from "react";
import { useProductState } from "./useProductState";
import { FETCHER } from "../../../../../server-action/api";
import ProductDetailsSkeleton from "../ProductDetailsSkeleton";
import ImageGallery from "./ImageGallery";
import ProductInfo from "./ProductInfo";
import ProductTabs from "./ProductTabs";
import { useCart } from "../../../../context/CartContext";
import { privateRequest } from "@/app/server-action/request";
import toast from "react-hot-toast";
import { RelatedProduct } from "./RelatedProduct";
import { ProductReview } from "./ProductReview";

export default function SinglePageDetails() {
  const { slug } = useParams();
  const router = useRouter();
  const { refreshCart } = useCart();

  const [loading, setLoading] = useState(false);
  const [notFound, setNotFound] = useState(false);
  const [product, setProduct] = useState<IProduct | null>(null);
  const [review, setReview] = useState<any>(null);
  const [relatedProduct, setRelatedProduct] = useState<IProduct[] | null>([]);
  const [superId, setSuperId] = useState<string>("");

  const {
    selectedColorIndex,
    selectedSize,
    setSelectedSize,
    quantity,
    setQuantity,
    selectedImage,
    setSelectedImage,
    activeTab,
    setActiveTab,
    setSelectedColorIndex,
  } = useProductState(product);

  // Memoized values
  const productImages = useMemo(
    () => product?.images?.map((i) => i.image) || ["/no-image.png"],
    [product]
  );

  const selectedColor = useMemo(
    () => product?.images?.[selectedColorIndex],
    [product, selectedColorIndex]
  );

  const colors = useMemo(() => product?.images || [], [product]);

  const currentPrice = useMemo(
    () => (product?.offer ? product?.priceAfterOffer : product?.mrpRate ?? 0),
    [product]
  );

  // Load product data
  useEffect(() => {
    const loadData = async () => {
      if (!slug) return;

      setLoading(true);
      try {
        const resp: any = await FETCHER(`productbyslug/${slug}`);

        if (!resp?.data?.result) {
          setNotFound(true);
          return;
        }

        setProduct(resp?.data?.result);
        setReview(resp?.data?.reviewList);

        // Fetch superid silently - don't block UI
        privateRequest
          .get("superid")
          .then((res) => setSuperId(res?.data?.data))
          .catch((error) => console.warn("SuperId fetch failed:", error));
      } catch (error) {
        console.error("Product fetch failed:", error);
        setNotFound(true);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [slug]);

  // Load related products
  useEffect(() => {
    const loadRelatedProduct = async () => {
      if (!product?.category?._id) return;

      try {
        const res = await FETCHER<any>(
          `product?category=${product.category._id}&limit=8`
        );
        // Filter out current product if needed
        const filteredProducts = res?.data?.products?.filter(
          (p: IProduct) => p._id !== product._id
        );
        setRelatedProduct(filteredProducts || []);
      } catch (error) {
        console.error("Related product fetch failed:", error);
        setRelatedProduct([]);
      }
    };

    loadRelatedProduct();
  }, [product]);

  useEffect(() => {
    if (notFound) {
      router.replace("/");
    }
  }, [notFound, router]);

  const handleAddToCart = useCallback(async () => {
    if (!product) return;

    if (product.stockCount <= product.minimumOrderQuantity) {
      toast.error("Product is out of stock");
      return;
    }

    const toastId = toast.loading("Adding to cart...");

    try {
      let cart = null;
      let cartItems = [];

      try {
        const cartRes = await privateRequest.get("mycart");
        cart = cartRes?.data?.data;
        cartItems = cart?.productList || [];
      } catch (err: any) {
        if (err?.response?.data?.message !== "Cart not found") {
          throw err;
        }
      }

      const existingItemIndex = cartItems.findIndex(
        (item: any) =>
          item?.product?._id === product._id &&
          item.size === selectedSize &&
          item.color === selectedColor?.code
      );

      if (cart && existingItemIndex !== -1) {
        // Update existing item
        const existingItem = cartItems[existingItemIndex];
        const newQty = (existingItem.quantity ?? 0) + quantity;

        const updatedProductList = cartItems.map((item: any, idx: number) =>
          idx === existingItemIndex
            ? {
                product: item.product._id,
                size: selectedSize,
                color: selectedColor?.code,
                quantity: newQty,
                purchaseRate: currentPrice,
                totalAmount: newQty * (currentPrice || 1),
              }
            : {
                product: item.product._id,
                size: item.size,
                color: item.color,
                quantity: item.quantity,
                purchaseRate: item.purchaseRate,
                totalAmount: item.totalAmount,
              }
        );

        await privateRequest.patch(`cart/${cart._id}`, {
          productList: updatedProductList,
        });
        toast.success("Cart updated successfully", { id: toastId });
      } else {
        // Add new item
        await privateRequest.post("cart", {
          productList: [
            {
              product: product._id,
              quantity,
              size: selectedSize,
              color: selectedColor?.code,
              purchaseRate: currentPrice,
              totalAmount: (currentPrice || 1) * quantity,
            },
          ],
        });
        toast.success("Added to cart successfully", { id: toastId });
      }

      await refreshCart();
    } catch (error) {
      console.error("Error adding to cart:", error);
      toast.error("Failed to add to cart. Please try again.", { id: toastId });
    }
  }, [
    product,
    selectedSize,
    selectedColor,
    quantity,
    currentPrice,
    refreshCart,
  ]);

  const handleBuyNow = useCallback(async () => {
    if (!product) return;

    if (product.stockCount <= product.minimumOrderQuantity) {
      toast.error("Product is out of stock");
      return;
    }

    const params = new URLSearchParams();
    if (selectedSize) params.set("size", selectedSize);
    if (selectedColor?.code) params.set("color", selectedColor.code);
    const query = params.toString();

    router.push(`/buy-now/${product._id}/${quantity}${query ? `?${query}` : ""}`);
  }, [product, quantity, router, selectedSize, selectedColor]);

  if (loading) {
    return <ProductDetailsSkeleton />;
  }

  if (notFound) {
    return null;
  }

  if (!product) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🛒</div>
          <h2 className="text-2xl font-semibold text-gray-700 mb-2">
            Product Not Found
          </h2>
          <p className="text-gray-500">
            The product you're looking for doesn't exist or has been removed.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 py-6 md:py-10 md:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-6 text-sm">
          <ol className="flex items-center space-x-2 text-gray-600">
            <li>
              <button
                onClick={() => router.push("/")}
                className="hover:text-[#f85606] transition-colors"
              >
                Home
              </button>
            </li>
            <li className="text-gray-400">/</li>
            <li>
              <button
                onClick={() => router.push("/products")}
                className="hover:text-[#f85606] transition-colors"
              >
                Products
              </button>
            </li>
            <li className="text-gray-400">/</li>
            <li className="text-gray-800 font-medium truncate max-w-[200px]">
              {product.productName}
            </li>
          </ol>
        </nav>

        {/* Product Section */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="grid lg:grid-cols-2 gap-8 p-6 md:p-8">
            <ImageGallery
              images={productImages}
              selectedImage={selectedImage}
              onImageSelect={setSelectedImage}
            />

            <ProductInfo
              product={product}
              colors={colors}
              selectedColorIndex={selectedColorIndex}
              onColorSelect={setSelectedColorIndex}
              selectedColor={selectedColor}
              selectedSize={selectedSize}
              quantity={quantity}
              onSizeSelect={setSelectedSize}
              onQuantityChange={setQuantity}
              onAddToCart={handleAddToCart}
              handleBuy={handleBuyNow}
              superId={superId}
            />
          </div>
        </div>

        {/* Tabs Section */}
        <div className="mt-10">
          <ProductTabs
            product={product}
            activeTab={activeTab}
            onTabChange={setActiveTab}
          />
        </div>

        {/* Reviews Section */}
        {review && review.length > 0 && (
          <div className="mt-12 bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                Customer Reviews
              </h2>
              <div className="flex items-center gap-2">
                <span className="text-yellow-500 text-xl">★</span>
                <span className="font-semibold text-gray-700">
                  {(
                    review.reduce(
                      (acc: number, r: any) => acc + r.reviewerRating,
                      0
                    ) / review.length
                  ).toFixed(1)}
                </span>
                <span className="text-gray-500">({review.length} reviews)</span>
              </div>
            </div>
            <div className="space-y-6 max-h-[600px] overflow-y-auto pr-2">
              {review.map((reviewItem: any, idx: number) => (
                <ProductReview
                  key={reviewItem._id || idx}
                  comment={reviewItem.comment}
                  reviewerRating={reviewItem.reviewerRating}
                  fullName={
                    reviewItem?.createdBy?.commonInfo?.personalInfo?.fullName
                  }
                />
              ))}
            </div>
          </div>
        )}

        {/* Related Products Section */}
        {relatedProduct && relatedProduct.length > 0 && (
          <div className="mt-12">
            <div className="mb-6">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                You May Also Like
              </h2>
              <p className="text-gray-600">
                Discover similar products our customers love
              </p>
            </div>
            <RelatedProduct products={relatedProduct} />
          </div>
        )}
      </div>
    </div>
  );
}