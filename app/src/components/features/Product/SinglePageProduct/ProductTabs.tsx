import { IProduct } from "../../../../types/global.types";

interface ProductTabsProps {
  product: IProduct | null;
  activeTab: "description" | "review";
  onTabChange: (tab: "description" | "review") => void;
}

export default function ProductTabs({
  product,
  activeTab,
  onTabChange,
}: ProductTabsProps) {
  return (
    <div className="mt-12">
      <div className="flex border-b border-gray-300">
        <button
          onClick={() => onTabChange("description")}
          className={`px-6 py-3 transition ${
            activeTab === "description"
              ? "border-b-2 border-orange-500 text-orange-500"
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          Description
        </button>
      </div>

      <div className="mt-6">
        {activeTab === "description" && (
          <div className="space-y-3 text-gray-600">
            <p>{product?.details}</p>
            {product?.specifications && product.specifications.length > 0 && (
              <ul className="list-disc pl-6 space-y-1">
                {product.specifications.map((spec, index) => (
                  <li key={spec.key || index}>
                    <strong>{spec.key}:</strong> {spec.value}{" "}
                    {spec.unit && spec.unit}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {activeTab === "review" && (
          <p className="text-gray-500">
            No reviews yet. Be the first to review this product.
          </p>
        )}
      </div>
    </div>
  );
}