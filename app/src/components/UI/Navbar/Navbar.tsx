"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "../../../context/CartContext";
import BottomNav from "./BottomNav";
import DesktopMenu from "./DesktopMenu";
import SearchBox from "./SearchBox";
import { useAuth } from "./useAuth";

export default function Navbar() {
  const isLogin = useAuth();
  const { cartCount } = useCart();

  return (
    <>
      {/* Top Navigation - Mobile & Desktop */}
      <nav className="bg-white sticky top-0 py-3 md:py-4 z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Desktop Header */}
          <div className="hidden md:flex items-center justify-between">
            <button 
              className="flex items-center gap-2 cursor-pointer"
              onClick={() => window.location.href = "/"}
            >
              <img src="/logo.png" width={106} height={60} alt="logo" className="h-15 w-auto shrink-0 object-contain" />
            </button>

            <div className="flex-1 mx-6">
              <SearchBox />
            </div>
            <DesktopMenu isLogin={isLogin} cartCount={cartCount} />
          </div>

          {/* Mobile / Tablet Header: logo + search */}
          <div className="md:hidden flex items-center gap-3">
            <Link href="/" className="shrink-0" aria-label="Home">
              <img src="/logo.png" width={95} height={36} alt="logo" className="h-9 w-auto object-contain" />
            </Link>
            <div className="flex-1 min-w-0">
              <SearchBox />
            </div>
          </div>
        </div>
      </nav>

      {/* Bottom Navigation - Mobile Only */}
      <BottomNav isLogin={isLogin} cartCount={cartCount} />
     

    </>
  );
}