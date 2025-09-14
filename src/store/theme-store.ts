import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';

type Theme = 'light' | 'dark' | 'system';

interface ThemeState {
  theme: Theme;
  resolvedTheme: 'light' | 'dark';
  isHydrated: boolean;
}

interface ThemeActions {
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  setHydrated: (hydrated: boolean) => void;
}

type ThemeStore = ThemeState & ThemeActions;

const getSystemTheme = (): 'light' | 'dark' => {
  if (typeof window === 'undefined') return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

const resolveTheme = (theme: Theme): 'light' | 'dark' => {
  if (theme === 'system') {
    return getSystemTheme();
  }
  return theme;
};

export const useThemeStore = create<ThemeStore>()(
  devtools(
    persist(
      (set, get) => ({
        // State
        theme: 'system',
        resolvedTheme: 'light',
        isHydrated: false,

        // Actions
        setTheme: (theme) => {
          const resolvedTheme = resolveTheme(theme);
          set({ theme, resolvedTheme }, false, 'setTheme');
          
          // Apply theme to document
          if (typeof document !== 'undefined') {
            const root = document.documentElement;
            root.classList.remove('light', 'dark');
            root.classList.add(resolvedTheme);
          }
        },

        toggleTheme: () => {
          const { theme } = get();
          const newTheme = theme === 'light' ? 'dark' : 'light';
          get().setTheme(newTheme);
        },

        setHydrated: (hydrated) => set({ isHydrated: hydrated }, false, 'setHydrated'),
      }),
      {
        name: 'theme-store',
        skipHydration: true,
        onRehydrateStorage: () => (state) => {
          if (state) {
            const resolvedTheme = resolveTheme(state.theme);
            state.resolvedTheme = resolvedTheme;
            state.isHydrated = true;
            
            // Apply theme to document on hydration
            if (typeof document !== 'undefined') {
              const root = document.documentElement;
              root.classList.remove('light', 'dark');
              root.classList.add(resolvedTheme);
            }
          }
        },
      }
    ),
    {
      name: 'theme-store',
    }
  )
);
