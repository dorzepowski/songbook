import { useCallback } from 'react';
import { toast } from 'sonner';

export function useShareHandler() {
  const handleShare = useCallback(async (url?: string, title?: string) => {
    const shareUrl = url || window.location.href;
    const shareTitle = title || 'Śpiewnik';
    
    if (navigator.share) {
      try {
        await navigator.share({ url: shareUrl, title: shareTitle });
      } catch (e) {
        // User cancelled - don't show error
        if ((e as Error).name !== 'AbortError') {
          // Fallback to clipboard
          await copyToClipboard(shareUrl);
        }
      }
    } else {
      await copyToClipboard(shareUrl);
    }
  }, []);

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success('Link skopiowany do schowka');
    } catch (e) {
      toast.error('Nie udało się skopiować linku');
    }
  };

  return { handleShare };
}
