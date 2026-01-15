import { useState, useEffect, useCallback } from 'react';

export type Theme = 'light' | 'dark' | 'high-contrast';
export type FontSize = 'xsmall' | 'small' | 'medium' | 'large' | 'xlarge' | 'xxlarge' | 'xxxlarge';

interface Preferences {
  theme: Theme;
  fontSize: FontSize;
}

const STORAGE_KEY = 'spiewnik-preferences';

const defaultPreferences: Preferences = {
  theme: 'light',
  fontSize: 'medium',
};

function getSystemTheme(): Theme {
  if (typeof window !== 'undefined' && window.matchMedia) {
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
  }
  return 'light';
}

function loadPreferences(): Preferences {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (e) {
    console.error('Failed to load preferences:', e);
  }
  return { ...defaultPreferences, theme: getSystemTheme() };
}

function savePreferences(prefs: Preferences): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
  } catch (e) {
    console.error('Failed to save preferences:', e);
  }
}

function applyTheme(theme: Theme): void {
  const root = document.documentElement;
  root.classList.remove('dark', 'high-contrast');
  if (theme === 'dark') {
    root.classList.add('dark');
  } else if (theme === 'high-contrast') {
    root.classList.add('high-contrast');
  }
}

function applyFontSize(fontSize: FontSize): void {
  const root = document.documentElement;
  root.classList.remove('font-scale-xsmall', 'font-scale-small', 'font-scale-medium', 'font-scale-large', 'font-scale-xlarge', 'font-scale-xxlarge', 'font-scale-xxxlarge');
  root.classList.add(`font-scale-${fontSize}`);
}

export function usePreferences() {
  const [preferences, setPreferences] = useState<Preferences>(loadPreferences);

  useEffect(() => {
    applyTheme(preferences.theme);
    applyFontSize(preferences.fontSize);
    savePreferences(preferences);
  }, [preferences]);

  const setTheme = useCallback((theme: Theme) => {
    setPreferences(prev => ({ ...prev, theme }));
  }, []);

  const setFontSize = useCallback((fontSize: FontSize) => {
    setPreferences(prev => ({ ...prev, fontSize }));
  }, []);

  const getFontSizePercent = useCallback((): number => {
    switch (preferences.fontSize) {
      case 'xsmall': return 70;
      case 'small': return 85;
      case 'medium': return 100;
      case 'large': return 115;
      case 'xlarge': return 130;
      case 'xxlarge': return 150;
      case 'xxxlarge': return 175;
      default: return 100;
    }
  }, [preferences.fontSize]);

  const increaseFontSize = useCallback(() => {
    const sizes: FontSize[] = ['xsmall', 'small', 'medium', 'large', 'xlarge', 'xxlarge', 'xxxlarge'];
    const currentIndex = sizes.indexOf(preferences.fontSize);
    if (currentIndex < sizes.length - 1) {
      setFontSize(sizes[currentIndex + 1]);
    }
  }, [preferences.fontSize, setFontSize]);

  const decreaseFontSize = useCallback(() => {
    const sizes: FontSize[] = ['xsmall', 'small', 'medium', 'large', 'xlarge', 'xxlarge', 'xxxlarge'];
    const currentIndex = sizes.indexOf(preferences.fontSize);
    if (currentIndex > 0) {
      setFontSize(sizes[currentIndex - 1]);
    }
  }, [preferences.fontSize, setFontSize]);

  return {
    theme: preferences.theme,
    fontSize: preferences.fontSize,
    setTheme,
    setFontSize,
    getFontSizePercent,
    increaseFontSize,
    decreaseFontSize,
  };
}
