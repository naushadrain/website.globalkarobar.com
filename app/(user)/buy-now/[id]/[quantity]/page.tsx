import { Suspense } from "react";
import BuyNowPage from "../../../../src/components/features/BuyNow/BuyNowPage";
import { LoadingCart } from "../../../../src/components/features/checkout/CartLoading";


export default function page() {
    return (
        <div className="bg-gray-50">
            <Suspense fallback={<LoadingCart />}>
                <BuyNowPage />
            </Suspense>
        </div>
    )
}
