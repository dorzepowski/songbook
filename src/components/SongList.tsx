import { useMemo, useRef, useCallback, useEffect } from 'react';
import { Song, groupSongsByLetter, getAvailableLetters } from '@/data/songs';
import { SongItem } from './SongItem';
import { AlphabetNav } from './AlphabetNav';

interface SongListProps {
  songs: Song[];
  showAlphabetNav?: boolean;
  activeLetter: string | null;
  setActiveLetter: (letter: string | null) => void;
  textFragment?: string;
}

export function SongList({ songs, showAlphabetNav = true, activeLetter, setActiveLetter, textFragment }: SongListProps) {
  const groupedSongs = useMemo(() => groupSongsByLetter(songs), [songs]);
  const availableLetters = useMemo(() => getAvailableLetters(songs), [songs]);
  const letterRefs = useRef<Map<string, HTMLDivElement>>(new Map());
  const containerRef = useRef<HTMLDivElement>(null);

  const scrollToLetter = useCallback((letter: string) => {
    const element = letterRefs.current.get(letter);
    if (element) {
      const headerHeight = 56 + 72 + 52; // Header + search + categories
      const y = element.getBoundingClientRect().top + window.scrollY - headerHeight - 8;
      window.scrollTo({ top: y, behavior: 'smooth' });
      setActiveLetter(letter);
    }
  }, [setActiveLetter]);

  // Observe which letter group is visible
  useEffect(() => {
    if (!showAlphabetNav) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const letter = entry.target.getAttribute('data-letter');
            if (letter) {
              setActiveLetter(letter);
            }
          }
        });
      },
      { rootMargin: '-50% 0px -50% 0px', threshold: 0 }
    );

    letterRefs.current.forEach((element) => {
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, [songs, showAlphabetNav, setActiveLetter]);

  const getLyricsPreview = (song: Song): string | undefined => {
    if (!textFragment) return undefined;
    const lowerFragment = textFragment.toLowerCase();
    for (const section of song.sections) {
      for (const line of section.lines) {
        const idx = line.text.toLowerCase().indexOf(lowerFragment);
        if (idx !== -1) {
          const start = Math.max(0, idx - 10);
          const end = Math.min(line.text.length, idx + textFragment.length + 10);
          return line.text.slice(start, end);
        }
      }
    }
    return undefined;
  };

  if (songs.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
        <p className="text-muted-foreground text-lg">Brak wyników</p>
        <p className="text-muted-foreground text-sm mt-1">Spróbuj zmienić kryteria wyszukiwania</p>
      </div>
    );
  }

  return (
    <>
      <div ref={containerRef} className="flex flex-col gap-2 px-4 pb-24">
        {Array.from(groupedSongs.entries()).map(([letter, letterSongs]) => (
          <div 
            key={letter} 
            ref={(el) => { if (el) letterRefs.current.set(letter, el); }}
            data-letter={letter}
          >
            <h2 className="text-primary font-semibold text-sm py-2">
              {letter}
            </h2>
            <div className="flex flex-col gap-2">
              {letterSongs.map((song) => (
                <SongItem 
                  key={song.id} 
                  song={song} 
                  showLyricsPreview={getLyricsPreview(song)}
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      {showAlphabetNav && (
        <AlphabetNav 
          availableLetters={availableLetters}
          activeLetter={activeLetter}
          onLetterClick={scrollToLetter}
        />
      )}
    </>
  );
}
