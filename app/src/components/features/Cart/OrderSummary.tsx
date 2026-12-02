import { useRouter } from "next/navigation";

interface OrderSummaryProps {
    selectedCount: number;
    selectedTotal: number;
    shippingFee: number;
    selectedItems: Set<string>;

}

export function OrderSummary({
    selectedCount,
    selectedTotal,
    shippingFee,
    selectedItems

}: OrderSummaryProps) {

    const router = useRouter();
    const proceedToCheckout = () => {
        localStorage.setItem(
            "checkout_items",
            JSON.stringify([...selectedItems])
        );
        router.push("/checkout");
    };
    return (
        <div className="bg-white rounded-lg p-6 sticky top-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">
                Order Summary
            </h2>

            <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                    <span className="text-gray-600">
                        Subtotal ({selectedCount} item{selectedCount !== 1 ? "s" : ""})
                    </span>
                    <span className="font-medium text-gray-900">
                        Rs. {selectedTotal.toLocaleString()}
                    </span>
                </div>
                <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Shipping Fee</span>
                    <span className="font-medium text-gray-900">
                        Rs. {shippingFee.toLocaleString() || "Free"}
                    </span>
                </div>
            </div>

            {/* Total */}
            <div className="border-t border-gray-200 pt-4 mb-6">
                <div className="flex justify-between items-center">
                    <span className="font-semibold text-gray-900">Grand Total</span>
                    <span className="text-2xl font-bold text-orange-600">
                        Rs. {(selectedTotal + shippingFee).toLocaleString()}
                    </span>
                </div>
            </div>

            {/* Checkout Button */}
            <button
                onClick={proceedToCheckout}
                disabled={selectedCount === 0}
                className={`w-full cursor-pointer py-3 rounded font-medium text-sm transition-colors ${selectedCount === 0
                    ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                    : "bg-orange-500 text-white hover:bg-orange-600"
                    }`}
            >
                PROCEED TO CHECKOUT({selectedCount})
            </button>
        </div>
    );
}