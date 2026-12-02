"use client";

import { useAuth } from "../../src/hooks/auth.hooks";
import { NotLoggedIn } from "../../src/components/UI/NotLoggedIn";
import { OrderHistory } from "../../src/components/features/Users/OrderHistory";


export default function Page() {
    const { isAuthenticated } = useAuth();
    return (
        <div className="bg-gray-50">
            {isAuthenticated ? <OrderHistory /> : <NotLoggedIn />}
        </div>
    )
}