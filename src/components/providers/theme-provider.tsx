'use client';

import { useEffect } from 'react';
import { useThemeStore } from '@/store/theme-store';

interface ThemeProviderProps {
  children: React.ReactNode;
  defaultTheme?: 'light' | 'dark' | 'system';
}

export function ThemeProvider({ children, defaultTheme = 'system' }: ThemeProviderProps) {
  const { setTheme, setHydrated } = useThemeStore();

  useEffect(() => {
    // Initialize theme on mount
    setTheme(defaultTheme);
    
    // Mark as hydrated after theme is set
    setHydrated(true);

    // Listen for system theme changes
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = () => {
      const { theme } = useThemeStore.getState();
      if (theme === 'system') {
        setTheme('system');
      }
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [defaultTheme, setTheme, setHydrated]);

  return <>{children}</>;
}
