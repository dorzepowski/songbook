import { useParams, Link, useNavigate, useLocation } from 'react-router-dom';
import { ChevronLeft, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getSongById, loadSongData } from '@/data/songs';
import { Song } from '@/data/types';
import { LyricsDisplay } from '@/components/LyricsDisplay';
import { SongNavigation } from '@/components/SongNavigation';
import { SettingsPopover } from '@/components/SettingsPopover';
import { useState, useEffect } from 'react';
import { useShareHandler } from '@/hooks/useShareHandler';

export default function SongView() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [song, setSong] = useState<Song | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(true);
  const { handleShare } = useShareHandler();
  
  const songId = parseInt(id || '0', 10);

  // Get the returnUrl from location state, default to home
  const returnUrl = (location.state as { returnUrl?: string })?.returnUrl || '/';

  useEffect(() => {
    loadSongData().then(() => {
      setSong(getSongById(songId));
      setIsLoading(false);
    });
  }, [songId]);

  const handleBack = () => {
    navigate(returnUrl);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-muted-foreground">Ładowanie...</div>
      </div>
    );
  }

  if (!song) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-2">Pieśń nie znaleziona</h1>
          <p className="text-muted-foreground mb-4">Nie znaleziono pieśni o numerze {id}</p>
          <Link to="/" className="text-primary hover:underline">
            Wróć do listy
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur">
        <div className="flex items-center justify-between h-14 px-2">
          <Button 
            variant="ghost" 
            size="icon"
            onClick={handleBack}
            className="h-10 w-10"
          >
            <ChevronLeft className="w-6 h-6" />
          </Button>
          <Button variant="ghost" size="icon" className="h-10 w-10" onClick={() => handleShare()}>
            <Share2 className="w-5 h-5" />
          </Button>
        </div>
      </header>

      {/* Song content */}
      <main className="container max-w-2xl px-4 py-6">
        {/* Title and metadata */}
        <div className="mb-8">
          <div className="flex items-start justify-between gap-4 mb-3">
            <h1 className="text-3xl font-bold leading-tight">{song.title}</h1>
            <span className="text-2xl font-semibold text-muted-foreground shrink-0">
              #{song.id.toString().padStart(2, '0')}
            </span>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {song.categories.map((category, index) => (
              <span 
                key={category} 
                className={`category-chip ${index === 0 ? 'active' : ''}`}
              >
                {category}
              </span>
            ))}
          </div>
        </div>

        {/* Lyrics */}
        <LyricsDisplay song={song} showChords={true} />
      </main>

      {/* Settings FAB */}
      <SettingsPopover open={settingsOpen} onOpenChange={setSettingsOpen} />

      {/* Bottom navigation */}
      <SongNavigation currentSongId={song.id} returnUrl={returnUrl} />
    </div>
  );
}
