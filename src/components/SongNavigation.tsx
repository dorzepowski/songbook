import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Song, getSongs, loadSongData } from '@/data/songs';
import { useMemo, useState, useEffect } from 'react';

interface SongNavigationProps {
  currentSongId: number;
  returnUrl?: string;
}

export function SongNavigation({ currentSongId, returnUrl = '/' }: SongNavigationProps) {
  const [songs, setSongs] = useState<Song[]>([]);

  useEffect(() => {
    loadSongData().then(() => {
      setSongs(getSongs());
    });
  }, []);

  const { prevSong, nextSong } = useMemo(() => {
    const sorted = [...songs].sort((a, b) => a.id - b.id);
    const currentIndex = sorted.findIndex(s => s.id === currentSongId);
    
    return {
      prevSong: currentIndex > 0 ? sorted[currentIndex - 1] : null,
      nextSong: currentIndex < sorted.length - 1 ? sorted[currentIndex + 1] : null,
    };
  }, [songs, currentSongId]);

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-background border-t z-40">
      <div className="flex">
        {prevSong ? (
          <Link 
            to={`/song/${prevSong.id}`}
            state={{ returnUrl }}
            className="w-1/2 flex items-center gap-2 p-4 hover:bg-accent/50 active:bg-accent/50 focus:bg-transparent transition-colors border-r"
          >
            <ChevronLeft className="w-5 h-5 text-muted-foreground flex-shrink-0" />
            <div className="min-w-0 flex-1">
              <div className="text-xs text-muted-foreground uppercase tracking-wider">Poprzednia</div>
              <div className="font-medium truncate">#{prevSong.id.toString().padStart(2, '0')} {prevSong.title}</div>
            </div>
          </Link>
        ) : (
          <div className="w-1/2 p-4 opacity-40 border-r">
            <div className="text-xs text-muted-foreground uppercase tracking-wider">Poprzednia</div>
            <div className="font-medium text-muted-foreground">—</div>
          </div>
        )}
        
        {nextSong ? (
          <Link 
            to={`/song/${nextSong.id}`}
            state={{ returnUrl }}
            className="w-1/2 flex items-center justify-end gap-2 p-4 hover:bg-accent/50 active:bg-accent/50 focus:bg-transparent transition-colors text-right"
          >
            <div className="min-w-0 flex-1">
              <div className="text-xs text-muted-foreground uppercase tracking-wider">Następna</div>
              <div className="font-medium truncate">#{nextSong.id.toString().padStart(2, '0')} {nextSong.title}</div>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground flex-shrink-0" />
          </Link>
        ) : (
          <div className="w-1/2 p-4 text-right opacity-40">
            <div className="text-xs text-muted-foreground uppercase tracking-wider">Następna</div>
            <div className="font-medium text-muted-foreground">—</div>
          </div>
        )}
      </div>
    </div>
  );
}
