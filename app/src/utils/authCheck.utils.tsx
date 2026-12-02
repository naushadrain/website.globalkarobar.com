"use client"

import Link from "next/link";


export const requireAuth = () => {
    const isAuthenticated = Boolean(localStorage.getItem("customer_token"));
    if (isAuthenticated) {
        return true;
    }
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
            {
                !isAuthenticated && (
                    <div className="sm:mx-auto sm:w-full sm:max-w-md">
                        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
                            <h2 className="mb-6 text-center text-3xl font-extrabold text-gray-900">Please log in to continue</h2>
                            <div className="mt-6">
                                <Link href={"/login"} className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                                    Login
                                </Link>
                            </div>
                        </div>
                    </div>
                )
            }
        </div>
    )
}