"use client";

import { IProduct } from "../../../types/global.types";

export default function SearchSuggestions({
  items,
  onSelect
}: {
  items: IProduct[];
  onSelect: (name: string) => void;
}) {
  return (
    <ul className="absolute z-40 top-full left-0 right-0 bg-gray-50 border rounded-lg shadow-md">
      {items.map((item) => (
        <li
          key={item._id}
          onMouseDown={() => onSelect(item.productName)}
          className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
        >
          {item.productName}  
        </li>
      ))}
    </ul>
  );
}
