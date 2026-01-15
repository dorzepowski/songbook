import { X, Filter } from 'lucide-react';
import { FilterState } from './FilterDrawer';

interface ActiveFiltersProps {
  filters: FilterState;
  onRemoveCategory: (category: string) => void;
  onRemoveTextFragment: () => void;
  onClearAll: () => void;
  resultsCount: number;
}

export function ActiveFilters({ filters, onRemoveCategory, onRemoveTextFragment, onClearAll, resultsCount }: ActiveFiltersProps) {
  const hasActiveFilters = filters.titleFragment || filters.textFragment || filters.categories.length > 0;

  if (!hasActiveFilters) return null;

  return (
    <div className="px-4 py-3 border-b space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm text-muted-foreground uppercase tracking-wider font-medium">
          <Filter className="w-4 h-4" />
          Wyniki wyszukiwania
        </div>
        <button 
          onClick={onClearAll}
          className="text-sm text-destructive font-medium hover:underline flex items-center gap-1"
        >
          <X className="w-4 h-4" />
          Wyczyść filtry
        </button>
      </div>
      
      <div className="flex flex-wrap gap-2">
        {filters.categories.map((category) => (
          <button
            key={category}
            onClick={() => onRemoveCategory(category)}
            className="filter-chip"
          >
            Kategoria: {category}
            <X className="w-3.5 h-3.5" />
          </button>
        ))}
        {filters.textFragment && (
          <button
            onClick={onRemoveTextFragment}
            className="filter-chip"
          >
            Tekst: "{filters.textFragment}"
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
