import { useState, useMemo, useCallback, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Header } from '@/components/Header';
import { SearchBar } from '@/components/SearchBar';
import { CategoryChips } from '@/components/CategoryChips';
import { SongList } from '@/components/SongList';
import { FilterDrawer, FilterState } from '@/components/FilterDrawer';
import { ActiveFilters } from '@/components/ActiveFilters';
import { InstallPrompt } from '@/components/InstallPrompt';
import { UpdatePrompt } from '@/components/UpdatePrompt';
import { getSongs, searchSongs, loadSongData } from '@/data/songs';

const emptyFilters: FilterState = { titleFragment: '', textFragment: '', categories: [] };

export default function Index() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isLoading, setIsLoading] = useState(true);
  const [songs, setSongs] = useState<ReturnType<typeof getSongs>>([]);
  
  // Parse URL params
  const initialSearch = searchParams.get('q') || '';
  const initialTextFragment = searchParams.get('text') || '';
  const initialCategories = searchParams.get('categories')?.split(',').filter(Boolean) || [];
  // Chip categories for AND filter within filtered categories
  const initialChipCategories = searchParams.get('chipCategories')?.split(',').filter(Boolean) || [];

  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);
  const [filters, setFilters] = useState<FilterState>({
    titleFragment: '',
    textFragment: initialTextFragment,
    categories: initialCategories,
  });
  // Selected chip categories for AND filtering
  const [selectedChipCategories, setSelectedChipCategories] = useState<string[]>(initialChipCategories);
  const [activeLetter, setActiveLetter] = useState<string | null>(null);

  // Load song data
  useEffect(() => {
    loadSongData().then(() => {
      setSongs(getSongs());
      setIsLoading(false);
    });
  }, []);

  // Update URL when filters change
  useEffect(() => {
    const params = new URLSearchParams();
    if (searchQuery) params.set('q', searchQuery);
    if (filters.textFragment) params.set('text', filters.textFragment);
    if (filters.categories.length > 0) params.set('categories', filters.categories.join(','));
    if (selectedChipCategories.length > 0) params.set('chipCategories', selectedChipCategories.join(','));
    
    setSearchParams(params, { replace: true });
  }, [searchQuery, filters, selectedChipCategories, setSearchParams]);

  // Reset chip categories when filter categories change
  useEffect(() => {
    setSelectedChipCategories([]);
  }, [filters.categories.length]);

  const filteredSongs = useMemo(() => {
    let result = songs;

    const hasAdvancedFilters = filters.titleFragment || filters.textFragment || filters.categories.length > 0;
    
    if (searchQuery || hasAdvancedFilters) {
      result = searchSongs(searchQuery, {
        titleFragment: filters.titleFragment,
        textFragment: filters.textFragment,
        categories: filters.categories.length > 0 ? filters.categories : undefined,
      });
    }

    // Apply AND filter for selected chip categories
    if (selectedChipCategories.length > 0) {
      result = result.filter(song => 
        selectedChipCategories.every(cat => song.categories.includes(cat))
      );
    }

    return result;
  }, [songs, searchQuery, filters, selectedChipCategories]);

  const handleApplyFilters = useCallback((newFilters: FilterState) => {
    setFilters(newFilters);
  }, []);

  const handleClearFilters = useCallback(() => {
    setFilters(emptyFilters);
    setSearchQuery('');
    setSelectedChipCategories([]);
  }, []);

  const handleRemoveCategory = useCallback((category: string) => {
    setFilters(prev => ({
      ...prev,
      categories: prev.categories.filter(c => c !== category),
    }));
  }, []);

  const handleRemoveTextFragment = useCallback(() => {
    setFilters(prev => ({ ...prev, textFragment: '' }));
  }, []);

  const handleChipCategoryToggle = useCallback((category: string) => {
    setSelectedChipCategories(prev => {
      if (prev.includes(category)) {
        return prev.filter(c => c !== category);
      } else {
        return [...prev, category];
      }
    });
  }, []);

  const handleSelectAllChips = useCallback(() => {
    setSelectedChipCategories([]);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-muted-foreground">Ładowanie...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <InstallPrompt />
      <UpdatePrompt />
      <Header />
      
      <SearchBar 
        value={searchQuery}
        onChange={setSearchQuery}
        onFilterClick={() => setFilterDrawerOpen(true)}
      />

      <ActiveFilters 
        filters={filters}
        onRemoveCategory={handleRemoveCategory}
        onRemoveTextFragment={handleRemoveTextFragment}
        onClearAll={handleClearFilters}
        resultsCount={filteredSongs.length}
      />

      <CategoryChips 
        filteredCategories={filters.categories}
        selectedChipCategories={selectedChipCategories}
        onChipCategoryToggle={handleChipCategoryToggle}
        onSelectAll={handleSelectAllChips}
      />

      <SongList 
        songs={filteredSongs}
        showAlphabetNav={true}
        activeLetter={activeLetter}
        setActiveLetter={setActiveLetter}
        textFragment={filters.textFragment}
      />

      <FilterDrawer 
        open={filterDrawerOpen}
        onOpenChange={setFilterDrawerOpen}
        filters={filters}
        onApply={handleApplyFilters}
        onClear={handleClearFilters}
      />
    </div>
  );
}
