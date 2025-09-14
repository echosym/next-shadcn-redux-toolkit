'use client';

import { useEffect } from 'react';
import { useTheme } from '@/hooks/use-redux-stores';

interface ThemeProviderProps {
  children: React.ReactNode;
  defaultTheme?: 'light' | 'dark' | 'system';
}

export function ThemeProvider({ children, defaultTheme = 'system' }: ThemeProviderProps) {
  const { setTheme, setHydrated, initializeTheme } = useTheme();

  useEffect(() => {
    // Initialize theme on mount
    setTheme(defaultTheme);
    
    // Mark as hydrated after theme is set
    setHydrated(true);
    initializeTheme();

    // Listen for system theme changes
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = () => {
      setTheme('system');
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [defaultTheme, setTheme, setHydrated, initializeTheme]);

  return <>{children}</>;
}
