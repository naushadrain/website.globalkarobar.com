import { IProduct } from "../../../types/global.types";
import { ProductCard } from "./ProductCard";
import { ProductCardSkeleton } from "./ProductSkeleton";




export const ProductGrid: React.FC<{
  products: IProduct[];
  viewMode: "grid" | "list";
  loading: boolean;
}> = ({ products, viewMode, loading }) => {
  return (
    <div
      className={`
        grid gap-4
        ${
          viewMode === "grid"
            ? "grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            : "grid-cols-1"
        }
      `}
    >
      {loading
        ? Array.from({ length: 8 }).map((_, i) => (
            <ProductCardSkeleton key={i} />
          ))
        : products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
    </div>
  );
};
