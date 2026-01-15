import { Music, Moon, Sun, Contrast, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { usePreferences, Theme } from '@/hooks/usePreferences';
import { useShareHandler } from '@/hooks/useShareHandler';

export function Header() {
  const { theme, setTheme } = usePreferences();
  const { handleShare } = useShareHandler();

  const themeIcons: Record<Theme, React.ReactNode> = {
    light: <Sun className="w-5 h-5" />,
    dark: <Moon className="w-5 h-5" />,
    'high-contrast': <Contrast className="w-5 h-5" />,
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center justify-between px-4">
        <a href="/" className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center">
            <Music className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="font-semibold text-lg">Śpiewnik</span>
        </a>

        <div className="flex items-center gap-1">
          {/* Theme Toggle */}
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="ghost" size="icon" className="h-9 w-9">
                {themeIcons[theme]}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-2" align="end">
              <div className="flex flex-col gap-1">
                <p className="text-xs text-muted-foreground px-2 py-1 uppercase tracking-wider font-medium">Motyw</p>
                <div className="flex gap-1">
                  <Button 
                    variant={theme === 'light' ? 'secondary' : 'ghost'} 
                    size="icon" 
                    className="h-9 w-9"
                    onClick={() => setTheme('light')}
                  >
                    <Sun className="w-4 h-4" />
                  </Button>
                  <Button 
                    variant={theme === 'dark' ? 'secondary' : 'ghost'} 
                    size="icon" 
                    className="h-9 w-9"
                    onClick={() => setTheme('dark')}
                  >
                    <Moon className="w-4 h-4" />
                  </Button>
                  <Button 
                    variant={theme === 'high-contrast' ? 'secondary' : 'ghost'} 
                    size="icon" 
                    className="h-9 w-9"
                    onClick={() => setTheme('high-contrast')}
                  >
                    <Contrast className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </PopoverContent>
          </Popover>

          {/* Share */}
          <Button variant="ghost" size="icon" className="h-9 w-9" onClick={() => handleShare()}>
            <Share2 className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </header>
  );
}
