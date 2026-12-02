import { CartItem } from "./CartItem";

interface CartItemsListProps {
  productList: any[];
  selectedItems: Set<string>;
  toggleItemSelection: (itemId: string) => void;
  handleQuantityChange: (itemId: string, newQuantity: number) => void;
  handleDeleteItem: (itemId: string) => void;
}

export function CartItemsList({
  productList,
  selectedItems,
  toggleItemSelection,
  handleQuantityChange,
  handleDeleteItem,
}: CartItemsListProps) {
  return (
    <div className="bg-white rounded-lg overflow-hidden divide-y divide-gray-100">
      {productList?.map((item) => (
        <CartItem
          key={item?._id}
          item={item}
          isSelected={selectedItems?.has(item?.product?._id)}
          onToggleSelection={() => toggleItemSelection(item?.product?._id)}
          onQuantityChange={handleQuantityChange}
          onDelete={handleDeleteItem}
          color={item?.color}
          size={item?.size}
        />
      ))}
    </div>
  );
}