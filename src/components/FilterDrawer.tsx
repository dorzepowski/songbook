import { X, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from '@/components/ui/drawer';
import { getCategories, loadSongData } from '@/data/songs';
import { useState, useEffect } from 'react';

export interface FilterState {
  titleFragment: string;
  textFragment: string;
  categories: string[];
}

interface FilterDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  filters: FilterState;
  onApply: (filters: FilterState) => void;
  onClear: () => void;
}

export function FilterDrawer({ open, onOpenChange, filters, onApply, onClear }: FilterDrawerProps) {
  const [localFilters, setLocalFilters] = useState<FilterState>(filters);
  const [categories, setCategories] = useState<string[]>([]);

  useEffect(() => {
    loadSongData().then(() => {
      setCategories(getCategories());
    });
  }, []);

  useEffect(() => {
    setLocalFilters(filters);
  }, [filters, open]);

  const handleCategoryToggle = (category: string) => {
    setLocalFilters(prev => {
      const newCategories = prev.categories.includes(category)
        ? prev.categories.filter(c => c !== category)
        : [...prev.categories, category];
      return { ...prev, categories: newCategories };
    });
  };

  const handleSelectAll = () => {
    const allCategories = categories.filter(c => c !== 'Wszystkie');
    setLocalFilters(prev => ({ ...prev, categories: allCategories }));
  };

  const handleApply = () => {
    onApply(localFilters);
    onOpenChange(false);
  };

  const handleClear = () => {
    const cleared: FilterState = { titleFragment: '', textFragment: '', categories: [] };
    setLocalFilters(cleared);
    onClear();
    onOpenChange(false);
  };

  const filterCategories = categories.filter(c => c !== 'Wszystkie');

  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="max-h-[85vh]">
        <DrawerHeader className="flex items-center justify-between pb-4 border-b">
          <DrawerTitle className="text-xl font-semibold">Filtrowanie</DrawerTitle>
          <DrawerClose asChild>
            <Button variant="ghost" size="icon" className="h-9 w-9">
              <X className="w-5 h-5" />
            </Button>
          </DrawerClose>
        </DrawerHeader>
        
        <div className="px-4 py-6 space-y-6 overflow-y-auto">
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Tytuł</label>
            <input
              type="text"
              value={localFilters.titleFragment}
              onChange={(e) => setLocalFilters(prev => ({ ...prev, titleFragment: e.target.value }))}
              placeholder="Wpisz tytuł pieśni..."
              className="w-full search-input h-12 px-4 text-base outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Fragment tekstu</label>
            <input
              type="text"
              value={localFilters.textFragment}
              onChange={(e) => setLocalFilters(prev => ({ ...prev, textFragment: e.target.value }))}
              placeholder="Szukaj po słowach..."
              className="w-full search-input h-12 px-4 text-base outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-foreground">Kategorie</label>
              <button 
                onClick={handleSelectAll}
                className="text-sm text-primary font-medium hover:underline"
              >
                Zaznacz wszystkie
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {filterCategories.map((category) => (
                <button
                  key={category}
                  onClick={() => handleCategoryToggle(category)}
                  className={`category-chip ${localFilters.categories.includes(category) ? 'active' : ''}`}
                >
                  {localFilters.categories.includes(category) && (
                    <span className="mr-1">✓</span>
                  )}
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex gap-3 p-4 border-t">
          <Button 
            variant="outline" 
            onClick={handleClear}
            className="flex-1 h-12 text-base"
          >
            Wyczyść
          </Button>
          <Button 
            onClick={handleApply}
            className="flex-1 h-12 text-base"
          >
            Zastosuj
          </Button>
        </div>
      </DrawerContent>
    </Drawer>
  );
}
