

"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { privateRequest } from "../../server-action/request";

interface CartContextType {
  cartCount: number;
  refreshCart: () => void;
  incrementCart: (qty: number) => void;
}

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cartCount, setCartCount] = useState(0);

  const refreshCart = async () => {
    try {
      const res = await privateRequest.get("mycart");
      const totalQty = res?.data?.data?.productList?.length;
      setCartCount(totalQty);
    } catch {
      setCartCount(0);
    }
  };

  // For instant UI update
  const incrementCart = (qty: number) => {
    setCartCount(prev => prev + qty);
  };

  useEffect(() => {
    refreshCart();
  }, []);

  return (
    <CartContext.Provider value={{ cartCount, refreshCart, incrementCart }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext)!;
