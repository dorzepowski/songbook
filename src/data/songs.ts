import { Song, ChordLine, SongSection } from './types';

export type { Song, ChordLine, SongSection };

// Data will be loaded from JSON files
let songs: Song[] = [];
let categories: string[] = [];
let dataLoaded = false;

// Load data from JSON files
export async function loadSongData(): Promise<void> {
  if (dataLoaded) return;
  
  try {
    const [songsResponse, categoriesResponse] = await Promise.all([
      fetch('/data/songs.json'),
      fetch('/data/categories.json')
    ]);
    
    songs = await songsResponse.json();
    categories = await categoriesResponse.json();
    dataLoaded = true;
  } catch (error) {
    console.error('Failed to load song data:', error);
    throw error;
  }
}

export function getSongs(): Song[] {
  return songs;
}

export function getCategories(): string[] {
  return categories;
}

export function getSongById(id: number): Song | undefined {
  return songs.find(song => song.id === id);
}

export function getSongsByCategory(category: string): Song[] {
  if (category === 'Wszystkie') return songs;
  return songs.filter(song => song.categories.includes(category));
}

export function searchSongs(query: string, filters?: { 
  titleFragment?: string; 
  textFragment?: string; 
  categories?: string[] 
}): Song[] {
  let results = songs;

  // Basic search (number or title)
  if (query) {
    const num = parseInt(query, 10);
    if (!isNaN(num)) {
      results = results.filter(song => song.id === num || song.id.toString().includes(query));
    } else {
      const lowerQuery = query.toLowerCase();
      results = results.filter(song => 
        song.title.toLowerCase().includes(lowerQuery)
      );
    }
  }

  // Advanced filters
  if (filters) {
    if (filters.titleFragment) {
      const titleLower = filters.titleFragment.toLowerCase();
      results = results.filter(song => 
        song.title.toLowerCase().includes(titleLower)
      );
    }

    if (filters.textFragment) {
      const textLower = filters.textFragment.toLowerCase();
      results = results.filter(song => 
        song.sections.some(section => 
          section.lines.some(line => 
            line.text.toLowerCase().includes(textLower)
          )
        )
      );
    }

    if (filters.categories && filters.categories.length > 0) {
      results = results.filter(song => 
        filters.categories!.some(cat => song.categories.includes(cat))
      );
    }
  }

  return results;
}

export function getSortedSongs(): Song[] {
  return [...songs].sort((a, b) => 
    a.title.localeCompare(b.title, 'pl')
  );
}

export function groupSongsByLetter(songList: Song[]): Map<string, Song[]> {
  const sorted = [...songList].sort((a, b) => 
    a.title.localeCompare(b.title, 'pl')
  );
  
  const groups = new Map<string, Song[]>();
  
  sorted.forEach(song => {
    const firstLetter = song.title.charAt(0).toUpperCase();
    if (!groups.has(firstLetter)) {
      groups.set(firstLetter, []);
    }
    groups.get(firstLetter)!.push(song);
  });
  
  return groups;
}

export function getAvailableLetters(songList: Song[]): string[] {
  const letters = new Set<string>();
  songList.forEach(song => {
    letters.add(song.title.charAt(0).toUpperCase());
  });
  return Array.from(letters).sort((a, b) => a.localeCompare(b, 'pl'));
}
