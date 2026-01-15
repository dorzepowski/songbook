import { Search, SlidersHorizontal, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onFilterClick: () => void;
  placeholder?: string;
}

export function SearchBar({ value, onChange, onFilterClick, placeholder = 'Numer lub tytuł...' }: SearchBarProps) {
  return (
    <div className="flex gap-2 px-4 py-3">
      <div className="flex-1 relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full search-input pl-12 pr-10 h-12 text-base outline-none focus:ring-2 focus:ring-primary/20 transition-shadow"
        />
        {value && (
          <button 
            onClick={() => onChange('')}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>
      <Button 
        variant="outline" 
        size="icon"
        onClick={onFilterClick}
        className="h-12 w-12 rounded-xl shrink-0"
      >
        <SlidersHorizontal className="w-5 h-5" />
      </Button>
    </div>
  );
}
