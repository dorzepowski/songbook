import { useState, useEffect } from 'react';
import { RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function UpdatePrompt() {
  const [needRefresh, setNeedRefresh] = useState(false);
  const [registration, setRegistration] = useState<ServiceWorkerRegistration | null>(null);

  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.ready.then((reg) => {
        setRegistration(reg);
        
        reg.addEventListener('updatefound', () => {
          const newWorker = reg.installing;
          if (newWorker) {
            newWorker.addEventListener('statechange', () => {
              if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                setNeedRefresh(true);
              }
            });
          }
        });
      });

      // Check for updates periodically
      const interval = setInterval(() => {
        navigator.serviceWorker.ready.then((reg) => reg.update());
      }, 60 * 60 * 1000); // Check every hour

      return () => clearInterval(interval);
    }
  }, []);

  const handleUpdate = async () => {
    if (registration?.waiting) {
      registration.waiting.postMessage({ type: 'SKIP_WAITING' });
      // Wait for the new service worker to take over before reloading
      await new Promise(resolve => setTimeout(resolve, 500));
    }
    window.location.reload();
  };

  if (!needRefresh) return null;

  return (
    <div className="fixed bottom-20 left-4 right-4 z-50 max-w-md mx-auto">
      <div className="bg-card border border-border rounded-xl p-4 shadow-xl flex items-center gap-3 animate-in slide-in-from-bottom duration-300">
        <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
          <RefreshCw className="w-5 h-5 text-primary" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-foreground">Dostępna aktualizacja</p>
          <p className="text-xs text-muted-foreground">Odśwież, aby zobaczyć nową wersję</p>
        </div>
        <Button 
          onClick={handleUpdate}
          size="sm"
          className="flex-shrink-0"
        >
          Odśwież
        </Button>
      </div>
    </div>
  );
}
