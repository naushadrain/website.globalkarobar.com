

import { IProduct } from "../../../../types/global.types";

export const calculateTotalPrice = (price: number, quantity: number): number => {
  return price * quantity;
};

export const formatPrice = (price: number): string => {
  return `Rs.${price.toLocaleString()}.00`;
};

export const getProductImages = (product: IProduct | null): string[] => {
  return product?.images?.map((i) => i.image) || ["/no-image.png"];
};

export const isQuantityValid = (
  quantity: number,
  min: number,
  max: number
): boolean => {
  return quantity >= min && quantity <= max;
};