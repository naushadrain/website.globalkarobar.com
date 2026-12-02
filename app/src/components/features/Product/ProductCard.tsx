import toast from "react-hot-toast";
import { Share2, ShoppingCart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { IProduct } from "../../../types/global.types";
import { useIsLoggedIn } from "@/app/src/hooks/useIsLoggedIn";
import LoginToSeePrice from "../../UI/LoginToSeePrice";

export default function ProductCard({ product, hoveredId, setHoveredId, itemsVisible }: { 
    product: IProduct, 
    hoveredId: any, 
    setHoveredId: any,
    itemsVisible: number 
}) {
    
    const isOutOfStock = Number(product?.stockCount) <= 0;
    const isLoggedIn = useIsLoggedIn();

    // Logged-out users get a toast instead of opening the product page
    const handleCartClick = (e: React.MouseEvent) => {
        if (!localStorage.getItem("customer_token")) {
            e.preventDefault();
            e.stopPropagation();
            toast.error("Please login to add products to your cart");
        }
    };

    const getWidthClass = () => {
        if (itemsVisible === 1) return "w-full";
        if (itemsVisible === 2) return "w-1/2";
        if (itemsVisible === 3) return "w-1/3";
        if (itemsVisible === 4) return "w-1/4";
        return "w-1/5";
    };

    return (
        <Link
            href={`/products/${product?.slug || product._id}`}
            className={`bg-white px-4 sm:px-6  rounded-lg shadow-md overflow-hidden group cursor-pointer transition-all duration-300 hover:shadow-xl flex-shrink-0 ${getWidthClass()} px-1 sm:px-0`}
            onMouseEnter={() => setHoveredId(product._id)}
            onMouseLeave={() => setHoveredId(null)}
        >
            <div className="relative overflow-hidden bg-gray-100 aspect-square">
                {isOutOfStock && (
                    <span className="absolute left-2 top-2 z-10 rounded bg-red-600 px-2 py-1 text-xs font-bold text-white shadow">
                        Out of Stock
                    </span>
                )}
                <img
                    src={product?.images?.[0]?.image || "https://globalkarobar.com.np/public/uploads/all/wna06RuA9YPZDIIjv9ED1KTI1JRATJII7fZY9dA4.png"}
                    alt={product?.productName}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, (max-width: 1280px) 25vw, 20vw"
                />
                <div
                    className={`absolute right-2 sm:right-3 top-2 sm:top-3 flex flex-col gap-1 sm:gap-2 transition-all duration-300 ${hoveredId === product._id
                            ? "opacity-100 translate-x-0"
                            : "opacity-0 translate-x-4"
                        }`}
                >
                    <button
                        onClick={handleCartClick}
                        aria-label="Add to cart"
                        className="bg-[#1B57A7] p-1.5 sm:p-2 text-white rounded-full shadow-lg hover:bg-[#f85606] transition-all transform hover:scale-105 sm:hover:scale-110">
                        <ShoppingCart className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5" />
                    </button>
                    <button className="bg-[#1B57A7] p-1.5 sm:p-2 text-white rounded-full shadow-lg hover:bg-[#f85606] transition-all transform hover:scale-105 sm:hover:scale-110">
                        <Share2 className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5" />
                    </button>
                </div>
            </div>
            <div className="p-2 sm:p-3 md:p-4">
                {isLoggedIn ? (
                    <p className="text-[#f85606] font-bold text-sm sm:text-base md:text-lg mb-1 sm:mb-2">
                        Rs.{product.mrpRate}
                    </p>
                ) : (
                    <LoginToSeePrice className="mb-1 sm:mb-2" />
                )}
                <h3 className="text-gray-700 text-xs sm:text-sm line-clamp-2 leading-relaxed">
                    {product.productName}
                </h3>
            </div>
        </Link>
    );
}