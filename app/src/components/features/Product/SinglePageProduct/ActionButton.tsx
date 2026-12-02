"use client";

import { useEffect, useState } from "react";
import {
  MessageCircleQuestionMark,
  ShoppingCart
} from "lucide-react";
import Link from "next/link";
import toast from "react-hot-toast";
import ChatNow from "./ChatNow";
import { useAuth } from "@/app/src/hooks/auth.hooks";

interface ActionButtonsProps {
  onAddToCart: () => void;
  handleBuy: () => void;
  createdBy: string;
}

export default function ActionButtons({ onAddToCart, createdBy, handleBuy }: ActionButtonsProps) {
  const [chatOpen, setChatOpen] = useState(false);
  const { isAuthenticated } = useAuth();

  // 🔐 Auth guard helper
  const requireAuth = (callback: () => void) => {
    if (!isAuthenticated) {
      toast.error("Please login to continue");
      return;
    }
    callback();
  };

  const handleBuyNow = () => {
    requireAuth(() => {
      handleBuy();
    });
  };

  const handleAddToCart = () => {
    requireAuth(() => {
      onAddToCart();
    });
  };

  const handleChatOpen = () => {
    requireAuth(() => {
      setChatOpen(true);
    });
  };



  return (
    <>
      {/* Cart actions */}
      <div className="grid grid-cols-2 gap-4">
        <button
          onClick={handleAddToCart}
          className="cursor-pointer bg-orange-100 text-orange-600 py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-orange-200 transition"
        >
          <ShoppingCart size={20} /> Add to cart
        </button>

        <button
          onClick={handleBuyNow}
          className="cursor-pointer bg-orange-500 text-white py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-orange-600 transition"
        >
          <ShoppingCart size={20} /> Buy Now
        </button>
      </div>

      {/* Chat / Inquiry */}
      <div className="grid grid-cols-2 gap-4 mt-4">
        <button
          onClick={handleChatOpen}
          className="bg-green-600 cursor-pointer text-white py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-green-700 transition"
        >
          Chat Now
        </button>

        <Link
          href="/contact-us"
          className="bg-blue-600 text-white py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-blue-700 transition"
        >
          <MessageCircleQuestionMark size={20} /> Inquiry
        </Link>
      </div>

      {/* Chat Modal */}
      <ChatNow
        createdBy={createdBy}
        open={chatOpen}
        onClose={() => setChatOpen(false)}
      />
    </>
  );
}
