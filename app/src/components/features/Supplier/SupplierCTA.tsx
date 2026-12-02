"use client";

import Link from "next/link";

export default function SupplierCTA() {
    return (
        <section className="bg-slate-900 text-white">
            <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">

                {/* Left Content */}
                <div>
                    <h2 className="text-3xl font-bold">
                        Are You a Supplier or Manufacturer?
                    </h2>
                    <p className="mt-4 text-slate-300 max-w-lg">
                        Join our B2B marketplace and connect with verified buyers,
                        wholesalers, and enterprises. Scale your business with bulk
                        orders and secure payments.
                    </p>

                    <div className="mt-6 flex gap-4">
                        <Link href={"/register"} className="px-4 md:px-6 py-3 text-sm rounded-lg bg-blue-600 hover:bg-blue-700 font-medium">
                            Register as Supplier
                        </Link>
                        <Link href={"/login"} className="px-4 md:px-6 py-3 text-sm rounded-lg border border-slate-600 hover:bg-slate-800">
                            Supplier Login
                        </Link>
                    </div>
                </div>

                {/* Right Visual */}
                <div className="hidden md:flex justify-center">
                    <div className="w-full max-w-sm rounded-xl bg-slate-800 p-6">
                        <p className="text-sm text-slate-400 mb-2">
                            What suppliers get
                        </p>
                        <ul className="space-y-3">
                            <li className="flex items-center gap-2">
                                ✅ Bulk & repeat orders
                            </li>
                            <li className="flex items-center gap-2">
                                ✅ Verified B2B buyers
                            </li>
                            <li className="flex items-center gap-2">
                                ✅ Easy product & price management
                            </li>
                            <li className="flex items-center gap-2">
                                ✅ Secure & fast payouts
                            </li>
                        </ul>
                    </div>
                </div>

            </div>
        </section>
    );
}
