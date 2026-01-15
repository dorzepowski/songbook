import { ChevronRight, Music } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { Song } from '@/data/types';

// LVED

interface SongItemProps {
  song: Song;
  showLyricsPreview?: string;
}

function Categories({ categories }: { categories: string[] }) {
  return <span className="truncate">{categories.join(', ')}</span>;
}

function LyricsPreview({ lyrics }: { lyrics: string }) {
  return <>{ lyrics && <>• <span className="text-primary">...{lyrics}...</span> </> }</>;
}

export function SongItem({ song, showLyricsPreview }: SongItemProps) {
  const location = useLocation();
  
  // Create the return URL from current location (including search params)
  const returnUrl = location.pathname + location.search;

  return (
    <Link 
      to={`/song/${song.id}`}
      state={{ returnUrl }}
      className="song-item-card flex items-center gap-4 px-4 py-3 bg-card rounded-xl border hover:bg-accent/50 transition-colors group"
    >
      <div className="song-number">
        {song.id}
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-base truncate">{song.title}</h3>
        <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <LyricsPreview lyrics={showLyricsPreview} />
        </div>
        <div className="flex items-center gap-1.5 text-sm text-muted-foreground"><Music className="w-3.5 h-3.5" /> <Categories categories={song.categories} /></div>
      </div>
      <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors shrink-0" />
    </Link>
  );
}
