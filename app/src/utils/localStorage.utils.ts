"use client"

export const loadCartState = () => {
  try {
    const serializedState = localStorage.getItem("cart");
    if (serializedState === null) return undefined;
    return JSON.parse(serializedState);
  } catch {
    return undefined;
  }
};

export const saveCartState = (state: any) => {
  try {
    localStorage.setItem("cart", JSON.stringify(state));
  } catch {
  }
};
