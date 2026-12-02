


// "use client"

// import { useState } from "react";
// import { BEST_SELLING_PRODUCT } from "../../../data/product.data";
// import { ProductCard } from "./FeatureProducts";


// export default function RelatedProducts() {
//     const [hoveredId, setHoveredId] = useState(null);
//     return (
//         <div className=" bg-gray-50 py-8">
//             <div className="max-w-7xl mx-auto ">
//                 <div className="flex justify-between items-center mb-8">
//                     <h2 className="text-md md:text-3xl font-bold text-[#f85606] border-b-2 border-[#f85606] inline-block pb-2">Related Products</h2>
//                 </div>
//                 <div
//                     className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
//                 >
//                     {/* {BEST_SELLING_PRODUCT.map((product) => (
//                         <ProductCard
//                             key={product.id}
//                             product={product}
//                             hoveredId={hoveredId}
//                             setHoveredId={setHoveredId}
//                         />
//                     ))} */}
//                 </div>
//             </div>
//         </div>
//     )
// }