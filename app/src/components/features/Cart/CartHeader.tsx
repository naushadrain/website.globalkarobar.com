interface CartHeaderProps {
  selectedItems: Set<string>;
  allItemIds: string[];
  toggleSelectAll: () => void;
  handleBulkDelete: () => void;
}

export function CartHeader({
  selectedItems,
  allItemIds,
  toggleSelectAll,
  handleBulkDelete,
}: CartHeaderProps) {
  const selectedCount = selectedItems.size;

  return (
    <div className="bg-white rounded-lg p-4 flex items-center justify-between">
      <label className="flex items-center gap-2 cursor-pointer">
        <input
          type="checkbox"
          checked={selectedItems.size === allItemIds.length && allItemIds.length > 0}
          onChange={toggleSelectAll}
          className="w-4 h-4 rounded border-gray-300 text-gray-900 focus:ring-2 focus:ring-gray-400 cursor-pointer"
        />
        <span className="text-sm font-medium text-gray-700">
          SELECT ALL ({allItemIds.length} ITEM{allItemIds.length !== 1 ? "S" : ""})
        </span>
      </label>
      
      <button 
        onClick={handleBulkDelete}
        className={`flex items-center gap-2 text-sm transition-colors ${
          selectedCount === 0
            ? "text-gray-400 cursor-not-allowed"
            : "text-gray-600 hover:text-red-600"
        }`}
        disabled={selectedCount === 0}
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
        DELETE {selectedCount > 0 && `(${selectedCount})`}
      </button>
    </div>
  );
}