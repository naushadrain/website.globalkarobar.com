import toast from "react-hot-toast";
import { privateRequest } from "../../../../server-action/request";
import { ICartData } from "../../../types/global.types";
import { useCart } from "@/app/src/context/CartContext";

export function useCartOperations(
  cartData: ICartData | null,
  setCartData: (data: ICartData | null) => void,
  selectedItems: Set<string>,
  setSelectedItems: (items: Set<string>) => void,
) {
  const { refreshCart } = useCart();
  const handleQuantityChange = async (itemId: string, newQuantity: number) => {
    const product = cartData?.productList.find(i => i._id === itemId)?.product;

    if (!product || !cartData) return;

    // Out of stock check
    if (product.stockCount <= product.minimumOrderQuantity) {
      toast.error("Product is out of stock");
      return;
    }

    // Prevent quantity below 1
    if (newQuantity < 1) return;

    // Prevent quantity more than stock
    if (newQuantity > product.stockCount) {
      toast.error("Quantity Cannot be selected, more than stock");
      return;
    }

    const updatedProductList = cartData.productList.map(i =>
      i._id === itemId
        ? {
          ...i,
          quantity: newQuantity,
          totalAmount: i.purchaseRate * newQuantity
        }
        : i
    );

    const newTotalAmount = updatedProductList.reduce(
      (sum, i) => sum + i.totalAmount,
      0
    );

    // Optimistic update
    setCartData({
      ...cartData,
      productList: updatedProductList,
      totalAmount: newTotalAmount
    });

    try {
      await privateRequest.patch(`cart/${cartData._id}`, {
        productList: updatedProductList.map(i => ({
          product: i.product._id,
          quantity: i.quantity,
          size: i.size,
          color: i.color,
          purchaseRate: i.purchaseRate,
          totalAmount: i.purchaseRate * i.quantity
        })),
        totalAmount: newTotalAmount
      });
    } catch (error) {
      console.error("Error updating quantity:", error);
    }
  };



  // itemId is the cart row _id (works even if the product was deleted)
  const handleDeleteItem = async (itemId: string) => {
    if (!cartData) return;
    const previous = cartData;

    // Drop it from the selection too
    const removedProductId = cartData.productList.find(i => i._id === itemId)?.product?._id;
    if (removedProductId && selectedItems.has(removedProductId)) {
      const nextSelected = new Set(selectedItems);
      nextSelected.delete(removedProductId);
      setSelectedItems(nextSelected);
    }

    // Remove from the UI immediately
    const updatedProductList = cartData.productList.filter(i => i._id !== itemId);
    setCartData({
      ...cartData,
      productList: updatedProductList,
      totalAmount: updatedProductList.reduce((sum, i) => sum + i.totalAmount, 0),
    });

    try {
      await privateRequest.post(`removeproductfroncart/${cartData._id}`, {
        cartItemIds: [itemId],
      });
      toast.success("Item removed from cart!");
      refreshCart();

      // Sync with the server copy
      const response = await privateRequest.get("mycart");
      setCartData(response?.data?.data || null);
    } catch (error) {
      console.error("Error deleting item:", error);
      setCartData(previous);
      toast.error("Failed to remove item. Please try again.");
    }
  };

  const handleBulkDelete = async () => {
    if (selectedItems.size === 0) return;

    if (
      !confirm(
        `Are you sure you want to remove ${selectedItems.size} item(s)?`
      )
    ) {
      return;
    }

    try {
      // Remove from frontend immediately
      if (cartData) {
        const updatedProductList = cartData.productList.filter(
          (item) => !selectedItems.has(item.product._id)
        );

        const newTotalAmount = updatedProductList.reduce(
          (sum, item) => sum + item.totalAmount,
          0
        );

        setCartData({
          ...cartData,
          productList: updatedProductList,
          totalAmount: newTotalAmount,
        });
      }

      // API delete
      await privateRequest.post(
        `removeproductfroncart/${cartData?._id}`,
        {
          productIds: Array.from(selectedItems),
        }
      );

      // Clear selected
      setSelectedItems(new Set());

      toast.success(`${selectedItems.size} item(s) removed from cart!`);

      refreshCart();
    } catch (error) {
      console.error("Error deleting items:", error);
    }
  };

  return {
    handleQuantityChange,
    handleDeleteItem,
    handleBulkDelete,
  };
}