import { Check, Circle } from 'lucide-react';

interface CategoryChipsProps {
  filteredCategories: string[];
  selectedChipCategories: string[];
  onChipCategoryToggle: (category: string) => void;
  onSelectAll: () => void;
}

export function CategoryChips({ 
  filteredCategories, 
  selectedChipCategories, 
  onChipCategoryToggle,
  onSelectAll 
}: CategoryChipsProps) {
  // Only show if there are more than 1 category filtered
  if (filteredCategories.length <= 1) {
    return null;
  }

  const isAllSelected = selectedChipCategories.length === 0;

  return (
    <div className="flex gap-2 px-4 py-2 overflow-x-auto scrollbar-none">
      {/* "Wszystkie" chip */}
      <button
        onClick={onSelectAll}
        className={`category-chip whitespace-nowrap flex items-center gap-1.5 ${isAllSelected ? 'active' : ''}`}
      >
        {isAllSelected ? (
          <Check className="w-3.5 h-3.5" />
        ) : (
          <Circle className="w-3 h-3" />
        )}
        Wszystkie
      </button>
      
      {/* Category chips */}
      {filteredCategories.map((category) => {
        const isSelected = selectedChipCategories.includes(category);
        return (
          <button
            key={category}
            onClick={() => onChipCategoryToggle(category)}
            className={`category-chip whitespace-nowrap flex items-center gap-1.5 ${isSelected ? 'active' : ''}`}
          >
            {isSelected ? (
              <Check className="w-3.5 h-3.5" />
            ) : (
              <Circle className="w-3 h-3" />
            )}
            {category}
          </button>
        );
      })}
    </div>
  );
}
