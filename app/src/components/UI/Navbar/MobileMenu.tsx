"use client";
import Link from "next/link";
import CartButton from "./CartButton";
import { useState } from "react";
import { LANGUAGE_TYPE } from "../../../types/global.types";

interface MobileMenuProps {
  isLogin: boolean;
  cartCount: number;
}

export default function MobileMenu({ isLogin, cartCount }: MobileMenuProps) {
  const [lang, setLang] = useState<LANGUAGE_TYPE>("Nepal");

  const activeClass = "bg-[#f85606] text-white";
  const inactiveClass = "bg-gray-100 text-gray-700";

  return (
    <div className="md:hidden bg-white border-t border-gray-100 p-4 space-y-4">
      {/* Language Selection */}
      <div className="space-y-2">
        <p className="text-sm font-medium text-gray-700">Select Region</p>
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => setLang("Nepal")}
            className={`py-3 rounded-lg font-medium transition ${
              lang === "Nepal" ? activeClass : inactiveClass
            }`}
          >
            Buy From Nepal
          </button>
          <button
            onClick={() => setLang("China")}
            className={`py-3 rounded-lg font-medium transition ${
              lang === "China" ? activeClass : inactiveClass
            }`}
          >
            Buy From China
          </button>
        </div>
      </div>

      {/* Cart */}
      <div className="pt-2">
        <CartButton count={cartCount} />
      </div>

      {/* Quick Links */}
      <div className="space-y-2 pt-2 border-t border-gray-100">
        <Link
          href="/my-orders"
          className="block py-3 px-4 bg-gray-50 rounded-lg text-gray-700 font-medium hover:bg-gray-100 transition"
        >
          My Orders
        </Link>
        <Link
          href="/my-address"
          className="block py-3 px-4 bg-gray-50 rounded-lg text-gray-700 font-medium hover:bg-gray-100 transition"
        >
          My Addresses
        </Link>
      </div>
    </div>
  );
}