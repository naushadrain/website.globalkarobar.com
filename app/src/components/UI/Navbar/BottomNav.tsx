"use client";

import { Bell, Grid3x3, Home, Package, ShoppingCart, User } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import NotificationPanel from "./Notification";
import { useState, useSyncExternalStore } from "react";

const subscribeStorage = (callback: () => void) => {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
};

function useLocalStorageValue(key: string) {
  return useSyncExternalStore(
    subscribeStorage,
    () => localStorage.getItem(key),
    () => null
  );
}

interface BottomNavProps {
  isLogin: boolean;
  cartCount: number;
}

export default function BottomNav({ isLogin, cartCount }: BottomNavProps) {
  const pathname = usePathname();
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  // Same source as the desktop profile button (null during SSR)
  const profileImage = useLocalStorageValue("profileImage");
  const fullName = useLocalStorageValue("fullName");

  const firstName = fullName?.trim().split(/\s+/)[0];

  const navItems = [
    {
      label: "Home",
      icon: Home,
      href: "/",
      active: pathname === "/",
    },
    {
      label: "Categories",
      icon: Grid3x3,
      href: "/category",
      active: pathname === "/category",
    },
    {
      label: "Products",
      icon: Package,
      href: "/products",
      active: pathname.startsWith("/products"),
    },
    {
      label: "Cart",
      icon: ShoppingCart,
      href: "/my-cart",
      active: pathname.startsWith("/my-cart"),
      badge: cartCount > 0 ? cartCount : undefined,
    },

    // ✅ Only add Notifications if logged in
    ...(isLogin
      ? [
        {
          label: "Notifications",
          icon: Bell,
          href: null,
          active: notificationOpen,
          onClick: () => setNotificationOpen(true),
          badge: unreadCount > 0 ? unreadCount : undefined,
        },
      ]
      : []),

    {
      label: isLogin ? firstName || "Account" : "Login",
      icon: User,
      image: isLogin ? profileImage : null,
      href: isLogin ? "/my-profile" : "/login",
      active: pathname.startsWith("/my-profile") || pathname === "/login",
    },
  ];

  const itemClass = (active: boolean) =>
    `flex flex-col items-center justify-center gap-1 transition-colors w-full h-full ${active ? "text-[#f85606]" : "text-gray-500 hover:text-gray-700"
    }`;

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50">
    <div className={`grid ${isLogin ? "grid-cols-6" : "grid-cols-5"} h-16`}>
        {navItems.map((item) => {
          const Icon = item.icon;
          const content = (
            <>
              {/* Icon with optional badge */}
              <span className="relative">
                {"image" in item && item.image ? (
                  <img
                    src={item.image}
                    alt={item.label}
                    className={`h-[22px] w-[22px] rounded-full object-cover ${item.active ? "ring-2 ring-[#f85606]" : ""}`}
                  />
                ) : (
                  <Icon size={22} strokeWidth={item.active ? 2.5 : 2} />
                )}
                {item.badge !== undefined && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold rounded-full min-w-[16px] h-4 flex items-center justify-center px-0.5">
                    {item.badge > 99 ? "99+" : item.badge}
                  </span>
                )}
              </span>
              <span className={`max-w-full truncate px-1 text-xs ${item.active ? "font-semibold" : "font-medium"}`}>
                {item.label}
              </span>
            </>
          );

          // Render as button when there's an onClick (no navigation)
          if (item.onClick) {
            return (
              <button
                key={item.label}
                onClick={item.onClick}
                className={itemClass(item.active)}
              >
                {content}
              </button>
            );
          }

          // Render as Link for navigation items
          return (
            <Link
              key={item.label}
              href={item.href!}
              className={itemClass(item.active)}
            >
              {content}
            </Link>
          );
        })}
      </div>

      <NotificationPanel
        open={notificationOpen}
        onClose={() => setNotificationOpen(false)}
        onUnreadCountChange={setUnreadCount}
      />
    </nav>
  );
}