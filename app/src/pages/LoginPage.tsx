"use client";
import React, { useState } from "react";
import { Input } from "../components/UI/Input";
import { Button } from "../components/UI/Button";
import Link from "next/link";
import toast from "react-hot-toast";
import { Eye, EyeOff, User, Store } from "lucide-react";
import axios from "axios";
import { BACKEND_URL, USER_ROLE } from "../constant/constant";
import { Tooltip } from "../utils/Tooltip";
import { getAndStoreFcmToken } from "@/app/src/utils/notification";

export default function LoginPage() {
    const [role, setRole] = useState<"customer" | null>(null);
    const [identifier, setIdentifier] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        try {
            const response: any = await axios.post(`${BACKEND_URL}/login`, {
                username: identifier,
                password: password,
            });

            const data = response.data;
            if (data?.data?.token) {
                if (data?.data?.user?.role === USER_ROLE.RETAILER) {
                    localStorage.setItem("customer_token", data.data.token);
                    localStorage.setItem("profileImage", data.data.user?.profileImage || '');
                    localStorage.setItem("fullName", data.data.user?.fullName || '');
                    // Needs the token above to authorize saving the FCM token
                    await getAndStoreFcmToken();
                    toast.success("Login successful!");
                    window.location.href = "/";
                }else{
                    toast.error(`You are not authorized to login as ${data?.data?.user?.role}`);
                }

            } else {
                toast.error(response?.data?.message || "Login failed. Please try again.");
            }
        } catch (error: any) {
            toast.error(error?.response?.data?.message || "Login failed. Please try again.");
            console.error(error);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-50 to-gray-100 p-4">
            <div className="w-full max-w-md">

                {/* ================= ROLE SELECTION ================= */}
                {!role && (
                    <div className="bg-gray-50 rounded-2xl shadow-xl p-8">
                        <h1 className="text-3xl text-gray-700 font-bold text-center mb-6">
                            Choose Login Type
                        </h1>

                        <div className="grid grid-cols-1 gap-4">
                            {/* Customer Card */}
                            <div
                                onClick={() => setRole("customer")}
                                className="cursor-pointer border rounded-xl p-6 flex items-center gap-4 border-gray-300 hover:shadow-md transition"
                            >
                                <User className="text-[#f85606]" size={32} />
                                <div>
                                    <h2 className="font-semibold text-lg text-gray-700">Login as Buyer</h2>
                                    <p className="text-sm text-gray-500">
                                        Access your shopping account
                                    </p>
                                </div>
                            </div>

                            {/* Vendor Card */}
                            <div
                                onClick={() =>
                                    window.open("https://admin.globalkarobar.com", "_blank")
                                }
                                className="cursor-pointer border rounded-xl p-6 flex items-center gap-4 border-gray-300 hover:shadow-md transition"
                            >
                                <Store className="text-[#f85606]" size={32} />
                                <div>
                                    <h2 className="font-semibold text-lg text-gray-700">Login as Vendor</h2>
                                    <p className="text-sm text-gray-500">
                                        Go to vendor dashboard
                                    </p>
                                </div>
                            </div>
                            <Link
                                href="/register"
                                className="cursor-pointer border rounded-xl p-6 flex items-center gap-4 border-gray-300 hover:shadow-md transition"
                            >
                                <Store className="text-[#f85606]" size={32} />
                                <div>
                                    <h2 className="font-semibold text-lg text-gray-700">Register Form</h2>
                                    <p className="text-sm text-gray-500">
                                        Go to register form
                                    </p>
                                </div>
                            </Link>
                        </div>
                    </div>
                )}

                {/* ================= CUSTOMER LOGIN FORM ================= */}
                {role === "customer" && (
                    <div className="bg-white rounded-2xl shadow-xl p-8">
                        <div className="text-center mb-8">
                            <h1 className="text-3xl font-bold text-gray-900 mb-2">
                                Retailer Login
                            </h1>
                            <p className="text-gray-500 text-sm">
                                Sign in to continue to your account
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div>
                                <label className="flex gap-1  text-sm font-medium text-gray-700 mb-2">
                                    Phone or Email <Tooltip label="Required Field">
                                        <span className="text-red-500 text-lg">*</span>
                                    </Tooltip>
                                </label>
                                <Input
                                    type="text"
                                    value={identifier}
                                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setIdentifier(e.target.value)}
                                    placeholder="Enter your phone or email"
                                    className="text-gray-800"
                                    required
                                />
                            </div>

                            <div>
                                <label className="flex gap-1  text-sm font-medium text-gray-700 mb-2">
                                    Password <Tooltip label="Required Field">
                                        <span className="text-red-500 text-lg">*</span>
                                    </Tooltip>
                                </label>
                                <div className="relative">
                                    <Input
                                        type={showPassword ? "text" : "password"}
                                        value={password}
                                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
                                        placeholder="Enter your password"
                                        required
                                        className="pr-10 text-gray-800"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute inset-y-0 right-3 flex items-center text-gray-500"
                                    >
                                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </button>
                                </div>
                            </div>

                            <div className="flex justify-end">
                                <Link href="/forgot-password" className="text-sm text-[#f85606] font-medium cursor-pointer">
                                    Forgot Password?
                                </Link>
                            </div>

                            <Button>Login</Button>
                        </form>

                        <div className="mt-6 text-center">
                            <p className="text-sm text-gray-600">
                                Don&apos;t have an account?{" "}
                                <Link href="/register" className="text-[#f85606] font-medium">
                                    Create one now
                                </Link>
                            </p>
                        </div>

                        <button
                            onClick={() => setRole(null)}
                            className="mt-4 text-sm text-gray-500 hover:text-gray-700"
                        >
                            ← Back to login selection
                        </button>
                    </div>
                )}

                <p className="text-center text-xs text-gray-500 mt-6">
                    By continuing, you agree to our Terms of Service and Privacy Policy
                </p>
            </div>
        </div>
    );
}
