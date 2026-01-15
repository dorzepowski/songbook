import { useCallback, useMemo } from 'react';

interface AlphabetNavProps {
  availableLetters: string[];
  activeLetter: string | null;
  onLetterClick: (letter: string) => void;
}

const ALPHABET = 'ABCDEFGHIJKLMNOPRSTUWYZ'.split('');

export function AlphabetNav({ availableLetters, activeLetter, onLetterClick }: AlphabetNavProps) {
  const availableSet = useMemo(() => new Set(availableLetters), [availableLetters]);

  const handleClick = useCallback((letter: string) => {
    if (availableSet.has(letter)) {
      onLetterClick(letter);
    }
  }, [availableSet, onLetterClick]);

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-background/95 backdrop-blur border-t py-2 px-2 z-40">
      <div className="flex justify-start gap-1 overflow-x-auto scrollbar-none max-w-screen-lg mx-auto sm:justify-center sm:gap-0.5">
        {ALPHABET.map((letter) => {
          const isAvailable = availableSet.has(letter);
          const isActive = activeLetter === letter;
          
          return (
            <button
              key={letter}
              onClick={() => handleClick(letter)}
              disabled={!isAvailable}
              className={`alphabet-item flex-shrink-0 min-w-[32px] w-8 h-8 sm:min-w-0 sm:w-auto sm:h-auto ${isActive ? 'active' : ''} ${!isAvailable ? 'opacity-30 cursor-default' : ''}`}
              aria-label={`Przejdź do litery ${letter}`}
            >
              {letter}
            </button>
          );
        })}
      </div>
    </div>
  );
}
