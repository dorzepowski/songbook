import { Sun, Moon, Contrast, X, MoreVertical } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { usePreferences, Theme } from '@/hooks/usePreferences';

interface SettingsPopoverProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function SettingsPopover({ open, onOpenChange }: SettingsPopoverProps) {
  const { theme, setTheme, getFontSizePercent, increaseFontSize, decreaseFontSize } = usePreferences();

  return (
    <div className="fixed bottom-20 right-4 z-50">
      <Popover open={open} onOpenChange={onOpenChange}>
        <PopoverTrigger asChild>
          <Button 
            variant="default" 
            size="icon"
            className="h-14 w-14 rounded-full shadow-lg"
          >
            {open ? <X className="w-6 h-6" /> : <MoreVertical className="w-6 h-6" />}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-64 p-4" align="end" side="top" sideOffset={16}>
          <div className="space-y-4">
            {/* Font size */}
            <div className="space-y-2">
              <p className="text-xs text-muted-foreground uppercase tracking-wider font-medium">Wielkość tekstu</p>
              <div className="flex items-center justify-between bg-secondary rounded-lg p-1">
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={decreaseFontSize}
                  className="font-semibold text-lg h-9 w-12"
                >
                  A−
                </Button>
                <span className="text-sm font-medium">
                  {getFontSizePercent()}%
                </span>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={increaseFontSize}
                  className="font-semibold text-lg h-9 w-12"
                >
                  A+
                </Button>
              </div>
            </div>

            {/* Theme */}
            <div className="space-y-2">
              <p className="text-xs text-muted-foreground uppercase tracking-wider font-medium">Motyw</p>
              <div className="flex bg-secondary rounded-lg p-1">
                <Button 
                  variant={theme === 'light' ? 'default' : 'ghost'} 
                  size="sm" 
                  className="flex-1 h-9"
                  onClick={() => setTheme('light')}
                >
                  <Sun className="w-4 h-4" />
                </Button>
                <Button 
                  variant={theme === 'dark' ? 'default' : 'ghost'} 
                  size="sm" 
                  className="flex-1 h-9"
                  onClick={() => setTheme('dark')}
                >
                  <Moon className="w-4 h-4" />
                </Button>
                <Button 
                  variant={theme === 'high-contrast' ? 'default' : 'ghost'} 
                  size="sm" 
                  className="flex-1 h-9"
                  onClick={() => setTheme('high-contrast')}
                >
                  <Contrast className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}
