"use client";
import { ShoppingCart } from "lucide-react";
import Link from "next/link";

export default function CartButton({ count = 0 }: { count: number }) {
  return (
    <Link href="/my-cart" className="relative">
      <ShoppingCart className="w-6 h-6 text-black" />
      {count > 0 && (
        <span className="absolute -top-1 -right-2 bg-red-500 text-white w-5 h-5 rounded-full text-xs flex items-center justify-center">
          {count}
        </span>
      )}
    </Link>
  );
}
