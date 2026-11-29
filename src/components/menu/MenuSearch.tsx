import React from 'react';
import { Search, X } from 'lucide-react';

export interface MenuSearchProps {
  query: string;
  onChange: (query: string) => void;
  resultCount?: number;
  totalCount?: number;
}

export const MenuSearch: React.FC<MenuSearchProps> = ({
  query,
  onChange,
  resultCount,
  totalCount,
}) => {
  return (
    <div className="relative w-full max-w-md">
      <div className="relative flex items-center">
        <Search className="absolute left-3.5 w-4 h-4 text-charcoal/40 pointer-events-none" />
        <input
          type="search"
          value={query}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search menu items or ingredients..."
          className="w-full pl-10 pr-9 py-2.5 rounded-full bg-paper border border-sand text-sm font-sans text-charcoal placeholder:text-charcoal/40 focus:outline-none focus:border-tomato focus:ring-1 focus:ring-tomato transition-all"
          aria-label="Search menu items"
        />
        {query && (
          <button
            type="button"
            onClick={() => onChange('')}
            className="absolute right-3 w-5 h-5 flex items-center justify-center rounded-full hover:bg-sand/40 text-charcoal/60"
            aria-label="Clear search"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {query.trim().length > 0 && resultCount !== undefined && (
        <div className="absolute -bottom-6 left-2 text-[11px] font-sans text-charcoal/60">
          Showing {resultCount} {resultCount === 1 ? 'match' : 'matches'} out of {totalCount} items
        </div>
      )}
    </div>
  );
};
