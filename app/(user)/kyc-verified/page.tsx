"use client"

import { useAuth } from "../../src/hooks/auth.hooks";
import { KycVerificationPage } from "../../src/components/features/Users/KycVerification/KycVerificationPage";
import { NotLoggedIn } from "../../src/components/UI/NotLoggedIn";

export default function Page() {
    const { isAuthenticated } = useAuth();
    return (
        <div className="bg-gray-50">
            {
                isAuthenticated ? <KycVerificationPage /> :
                    <NotLoggedIn />
            }
        </div>
    )
}