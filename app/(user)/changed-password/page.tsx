"use client";


import { useAuth } from "../../src/hooks/auth.hooks";
import { ChangePassword } from "../../src/components/features/Users/ChangePassword";
import { NotLoggedIn } from "../../src/components/UI/NotLoggedIn";


export default function Page() {
    const { isAuthenticated } = useAuth();
    return (
        <div className="bg-gray-50">
            {
                isAuthenticated ? <ChangePassword /> :
                    <NotLoggedIn />
            }
        </div>
    )
}