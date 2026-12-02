"use client";

import { useAuth } from "../../src/hooks/auth.hooks";
import CartPage from "../../src/components/features/Cart/CartPage";
import { NotLoggedIn } from "../../src/components/UI/NotLoggedIn";

export default function Page() {
    const { isAuthenticated } = useAuth();
    return (
        <div className="bg-gray-50">
            {
                isAuthenticated ? <CartPage /> : <NotLoggedIn />
            }
        </div>
    )
}
