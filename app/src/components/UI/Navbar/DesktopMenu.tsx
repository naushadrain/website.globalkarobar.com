"use client";

import { LANGUAGE_TYPE } from "@/app/src/types/global.types";
import { Bell, LogOut, ShoppingBag, User, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import CartButton from "./CartButton";
import NotificationPanel from "./Notification";

export default function DesktopMenu({
  isLogin,
  cartCount,
}: {
  isLogin: boolean;
  cartCount: number;
}) {
  // Default language is Nepal
  const [lang, setLang] = useState<LANGUAGE_TYPE>("Nepal");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [showComingSoonModal, setShowComingSoonModal] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [fullName, setFullName] = useState<string | null>(null);
  const [isClient, setIsClient] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  const activeClass = "bg-[#f85606]";
  const inactiveClass = "bg-gray-200 text-gray-900";

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    setIsClient(true);

    const image = window.localStorage.getItem("profileImage");
    const fullName = window.localStorage.getItem("fullName");
    setProfileImage(image);
    setFullName(fullName);
  }, []);

  const handleNepalClick = () => {
    setLang("Nepal");
    window.location.reload();
  };

  const handleChinaClick = () => {
    setLang("China");
    setShowComingSoonModal(true);
  };

  const handleLogout = () => {
    setIsDropdownOpen(false);
    localStorage.removeItem("customer_token");
    localStorage.removeItem("fullName");
    localStorage.removeItem("checkout_items");
    localStorage.removeItem("profileImage");
    toast.success("Logged out successfully");
    window.location.href = "/";
  };






  return (
    <>
      <div className="hidden md:flex items-center gap-4">
        {/* <button
          onClick={handleNepalClick}
          className={`cursor-pointer px-4 py-2 ${lang === "Nepal" ? activeClass : inactiveClass
            } text-gray-50 border rounded-lg transition`}
        >
          Buy From Nepal
        </button>

        <button
          onClick={handleChinaClick}
          className={`cursor-pointer px-4 py-2 ${lang === "China" ? activeClass : inactiveClass
            } text-gray-50 border rounded-lg transition`}
        >
          Buy From China
        </button> */}

        {
          isLogin && (
            <div className="relative cursor-pointer" onClick={() => setNotificationOpen(true)}>
              <Bell className="w-6 h-6 text-gray-900" />

              {unreadCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </div>
          )
        }
        <CartButton count={cartCount} />

        {isLogin ? (
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="cursor-pointer p-1 border border-[#f85606] text-gray-800 rounded-full transition flex items-center justify-center"
              aria-label="Profile menu"
            >
              {isClient && profileImage ? (
                <div className="w-8 h-8 relative">
                  <img
                    src={profileImage}
                    alt="Profile"
                    className="w-full h-full rounded-full object-cover"
                  />
                </div>
              ) : (
                <User />
              )}
              <p className="text-sm px-1 text-gray-600">{fullName}</p>
            </button>

            {isDropdownOpen && (
              <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                <Link
                  href="/my-profile"
                  className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition"
                  onClick={() => setIsDropdownOpen(false)}
                >
                  <User />
                  <span className="text-gray-700">Manage My Account</span>
                </Link>
                <Link
                  href="/my-orders"
                  className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition"
                  onClick={() => setIsDropdownOpen(false)}
                >
                  <ShoppingBag />
                  <span className="text-gray-700">My Orders</span>
                </Link>
                <button
                  onClick={() => {
                    handleLogout();
                  }}
                  className="cursor-pointer flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition w-full text-left"
                >
                  <LogOut />
                  <span className="text-gray-700">Log out</span>
                </button>
              </div>
            )}
          </div>
        ) : (
          <Link href="/login">
            <button className="cursor-pointer px-4 py-2 bg-[#0e74bc] text-white rounded-lg transition">
              Login
            </button>
          </Link>
        )}

      </div>

      {/* Coming Soon Modal */}
      {showComingSoonModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 max-w-md w-full mx-4 relative">
            <button
              onClick={() => setShowComingSoonModal(false)}
              className="cursor-pointer absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition"
              aria-label="Close modal"
            >
              <X size={24} />
            </button>

            <div className="text-center">
              <div className="mb-4">
                <span className="text-6xl">🚀</span>
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                Coming Soon!
              </h2>
              <p className="text-gray-600 mb-6">
                We&apos;re working hard to bring you the ability to buy from China. Stay tuned for updates!
              </p>
              <button
                onClick={() => setShowComingSoonModal(false)}
                className="px-6 py-2 cursor-pointer bg-[#f85606] text-white rounded-lg hover:bg-[#d94805] transition"
              >
                Got it
              </button>
            </div>
          </div>
        </div>
      )}


      <NotificationPanel
        open={notificationOpen}
        onClose={() => setNotificationOpen(false)}
        onUnreadCountChange={setUnreadCount}
      />
    </>
  );
}