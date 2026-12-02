import { Grid3x3, List, Menu } from "lucide-react";


export const Header: React.FC<{
  totalItems: number;
  viewMode: 'grid' | 'list';
  onViewModeChange: (mode: 'grid' | 'list') => void;
  onMenuClick: () => void;
}> = ({ viewMode, onViewModeChange, onMenuClick }) => {
  return (
    <div className="bg-gray-50 border-b border-gray-200 p-4 mb-6 sticky top-0 z-30">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={onMenuClick}
            className="lg:hidden p-2 hover:bg-gray-100 rounded"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2">
            <span className="text-sm text-gray-600">View:</span>
            <button
              onClick={() => onViewModeChange('grid')}
              className={`p-2 rounded bg-gray-800 ${
                viewMode === 'grid' ? 'bg-gray-900' : 'hover:bg-gray-800'
              }`}
            >
              <Grid3x3 className="w-4 h-4" />
            </button>
            <button
              onClick={() => onViewModeChange('list')}
              className={`p-2 rounded ${
                viewMode === 'list' ? 'bg-gray-900' : 'hover:bg-gray-900'
              }`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
          
          <select className="border border-gray-900 rounded text-gray-900 px-3 py-2 text-sm">
            <option>Best Match</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
            <option>Most Popular</option>
          </select>
        </div>
      </div>
    </div>
  );
};