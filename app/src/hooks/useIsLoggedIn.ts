"use client";

import { useSyncExternalStore } from "react";

const subscribe = (callback: () => void) => {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
};

// true when a customer token is saved; false during SSR so markup matches
export function useIsLoggedIn() {
  return useSyncExternalStore(
    subscribe,
    () => !!localStorage.getItem("customer_token"),
    () => false
  );
}
