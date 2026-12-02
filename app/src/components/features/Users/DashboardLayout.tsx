'use client';

import { Menu, Settings, ShoppingBag, ShoppingCart, User, X, LogOut, MapPin, MessageSquareShare, Ticket } from 'lucide-react';
import Link from 'next/link';
import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';

const navItems = [
  { label: "My Profile", href: '/my-profile', icon: User },
  { label: 'My Cart', href: '/my-cart', icon: ShoppingCart },
  { label: "Kyc Verification", href: '/kyc-verified', icon: MapPin },
  { label: 'Orders', href: '/my-orders', icon: ShoppingBag },
  { label: 'To Review', href: '/to-review', icon: MessageSquareShare },
  { label: 'My Review', href: '/my-review', icon: MessageSquareShare },
  { label: 'Coupons', href: '/coupons', icon: Ticket },
  { label: 'Change password', href: '/changed-password', icon: Settings },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [activeTab, setActiveTab] = useState('/my-profile');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Sync active tab with URL
  useEffect(() => {
    setActiveTab(window.location.pathname);
  }, []);

  // Close sidebar on route change (mobile)
  useEffect(() => {
    const handleRouteChange = () => {
      setSidebarOpen(false);
    };
    
    window.addEventListener('popstate', handleRouteChange);
    return () => window.removeEventListener('popstate', handleRouteChange);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("customer_token");
    localStorage.removeItem("fullName");
    localStorage.removeItem("checkout_items");
    localStorage.removeItem("profileImage");
    toast.success('Logged out successfully');
    window.location.href = '/';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex h-screen max-w-7xl mx-auto">
        {/* Mobile Sidebar Overlay */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
            aria-hidden="true"
          />
        )}

        {/* Sidebar */}
        <aside
          className={`
            fixed lg:static inset-y-0 left-0 z-50
            w-64 sm:w-72 lg:w-64 xl:w-72
            bg-white border-r border-gray-200
            transform transition-transform duration-300 ease-in-out
            ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
            flex flex-col
            shadow-xl lg:shadow-none
          `}
        >
          {/* Logo & Close */}
          <div className="flex items-center justify-between px-4 sm:px-6 py-4 sm:py-5 border-b border-gray-200 flex-shrink-0">
            <h2 className="text-lg sm:text-xl font-bold text-gray-900">Dashboard</h2>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden text-gray-500 hover:text-gray-700 p-1 rounded-md hover:bg-gray-100 transition-colors"
              aria-label="Close sidebar"
            >
              <X className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-3 sm:px-4 py-4 sm:py-6 space-y-1 overflow-y-auto">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => {
                    setActiveTab(item.href);
                    setSidebarOpen(false);
                  }}
                  className={`
                    w-full flex items-center space-x-3 px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg
                    transition-all duration-200 text-left text-sm sm:text-base
                    ${isActive
                      ? 'bg-blue-50 text-blue-700 font-medium shadow-sm'
                      : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                    }
                  `}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <Icon className={`w-5 h-5 flex-shrink-0 ${isActive ? 'text-blue-600' : 'text-gray-400'}`} />
                  <span className="truncate">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Logout pinned at bottom */}
          <div className="px-3 sm:px-4 py-3 sm:py-4 border-t border-gray-200 flex-shrink-0">
            <button
              onClick={handleLogout}
              className="
                w-full flex items-center space-x-3 px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg
                text-red-600 hover:bg-red-50 transition-all duration-200
                text-sm sm:text-base font-medium
              "
            >
              <LogOut className="w-5 h-5 flex-shrink-0" />
              <span>Logout</span>
            </button>
          </div>
        </aside>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          {/* Top Header */}
          <header className="bg-white border-b border-gray-200 sticky top-0 z-30 flex-shrink-0">
            <div className="flex items-center justify-between px-3 sm:px-4 lg:px-6 xl:px-8 py-3 sm:py-4">
              <div className="flex items-center space-x-3 sm:space-x-4 min-w-0 flex-1">
                <button
                  onClick={() => setSidebarOpen(true)}
                  className="lg:hidden text-gray-500 hover:text-gray-700 p-1.5 rounded-md hover:bg-gray-100 transition-colors flex-shrink-0"
                  aria-label="Open sidebar"
                >
                  <Menu className="w-5 h-5 sm:w-6 sm:h-6" />
                </button>
                <div className="min-w-0 flex-1">
                  <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 truncate">
                    {navItems.find(item => item.href === activeTab)?.label || 'Dashboard'}
                  </h1>
                  <p className="text-xs sm:text-sm text-gray-500 mt-0.5 hidden sm:block">
                    Manage your business operations
                  </p>
                </div>
              </div>
            </div>
          </header>

          {/* Main Content */}
          <main className="flex-1 overflow-auto bg-gray-50">
            <div className="p-3 sm:p-4 lg:p-6 xl:p-8">
              {children}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}