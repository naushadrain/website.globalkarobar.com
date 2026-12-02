"use client";

import { useAuth } from "../../src/hooks/auth.hooks";
import { NotLoggedIn } from "../../src/components/UI/NotLoggedIn";
import MyProfile from '../../src/components/features/Users/MyProfile/MyProfile';

export default function Page() {
    const { isAuthenticated } = useAuth();
    return (
       <div className="bg-gray-50">
            {isAuthenticated ? <MyProfile /> : <NotLoggedIn />}
        </div>
    )
}