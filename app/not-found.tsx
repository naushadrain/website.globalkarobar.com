"use client";

import Link from "next/link";
import { ShoppingBag, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-6">
      <div className="max-w-lg text-center">
        <ShoppingBag className="mx-auto text-orange-600 w-16 h-16 mb-6" />

        <h1 className="text-5xl font-bold text-gray-900 mb-4">404</h1>

        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          Page Not Found
        </h2>

        <p className="text-gray-600 mb-8">
          Sorry, the product or page you&apos;re looking for doesn&apos;t exist or has been
          moved.
        </p>

        <div className="flex justify-center gap-4">
          <Link
            href="/"
            className="flex items-center gap-2 bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded-lg transition"
          >
            <ArrowLeft size={18} />
            Go Home
          </Link>

          <Link
            href="/shop"
            className="border border-orange-600 text-orange-600 hover:bg-orange-50 px-6 py-3 rounded-lg transition"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
