"use client";

import { useEffect, useState } from "react";
import { privateRequest } from "../../../../server-action/request";
import { ICartData } from "../../../types/global.types";
import { CartHeader, CartItemsList, EmptyCart, LoadingState, OrderSummary } from './Index';
import { useCartOperations } from "./useCartOperation";
export default function CartPage() {
  const [cartData, setCartData] = useState<ICartData | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedItems, setSelectedItems] = useState<Set<string>>(new Set());
  useEffect(() => {
    const fetchCartItems = async () => {
      try {
        const response = await privateRequest.get("mycart");
        setCartData(response?.data?.data || null);
      } catch (error) {
        console.error("Error fetching cart items:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCartItems();
  }, []);

  const {
    handleQuantityChange,
    handleDeleteItem,
    handleBulkDelete,
  } = useCartOperations(cartData, setCartData, selectedItems, setSelectedItems);

  const productList = cartData?.productList || [];
  const allItemIds = productList?.map((item) => item?.product?._id);

  const toggleItemSelection = (productId: string) => {
    const newSelected = new Set(selectedItems);

    if (newSelected.has(productId)) {
      newSelected.delete(productId);
    } else {
      newSelected.add(productId);
    }

    setSelectedItems(newSelected);
  };

  const toggleSelectAll = () => {
    if (selectedItems.size === allItemIds.length) {
      setSelectedItems(new Set());
    } else {
      setSelectedItems(new Set(allItemIds));
    }
  };

  const calculateSelectedTotal = () => {
    let total = 0;
    productList.forEach((item) => {
      if (selectedItems?.has(item?.product?._id)) {
        total += item?.totalAmount;
      }
    });
    return total;
  };


  const selectedTotal = calculateSelectedTotal();
  const selectedCount = selectedItems.size;
  const shippingFee = 0;

  return (
    <div className="bg-gray-50">
      {!loading && productList?.length === 0 && <EmptyCart />}
      <div className="max-w-7xl mx-auto p-4 md:p-6">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Cart Items - Left Side */}
          <div className="lg:col-span-2">
            {loading && <LoadingState />}

            {!loading && productList?.length > 0 && (
              <div className="space-y-4">
                <CartHeader
                  selectedItems={selectedItems}
                  allItemIds={allItemIds}
                  toggleSelectAll={toggleSelectAll}
                  handleBulkDelete={handleBulkDelete}
                />

                <CartItemsList
                  productList={productList}
                  selectedItems={selectedItems}
                  toggleItemSelection={toggleItemSelection}
                  handleQuantityChange={handleQuantityChange}
                  handleDeleteItem={handleDeleteItem}
                />
              </div>
            )}
          </div>

          {/* Order Summary - Right Side */}
          {!loading && productList.length > 0 && (
            <div className="lg:col-span-1">
              <OrderSummary
                selectedCount={selectedCount}
                selectedTotal={selectedTotal}
                shippingFee={shippingFee}
                selectedItems={selectedItems}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}