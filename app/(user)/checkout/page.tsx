"use client";

import CheckoutPage from "../../src/components/features/checkout/CheckoutPage";
import { NotLoggedIn } from "../../src/components/UI/NotLoggedIn";
import { useAuth } from "../../src/hooks/auth.hooks";

export default function Page() {
    const { isAuthenticated } = useAuth();
    return (
       <div className="bg-gray-50">
            {
                isAuthenticated ? <CheckoutPage /> : <NotLoggedIn />
            }
        </div>
    )
} 