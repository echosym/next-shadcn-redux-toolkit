import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type Theme = 'light' | 'dark' | 'system';

interface ThemeState {
  theme: Theme;
  resolvedTheme: 'light' | 'dark';
  isHydrated: boolean;
}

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

const initialState: ThemeState = {
  theme: 'system',
  resolvedTheme: 'light',
  isHydrated: false,
};

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    setTheme: (state, action: PayloadAction<Theme>) => {
      const resolvedTheme = resolveTheme(action.payload);
      state.theme = action.payload;
      state.resolvedTheme = resolvedTheme;
      
      // Apply theme to document
      if (typeof document !== 'undefined') {
        const root = document.documentElement;
        root.classList.remove('light', 'dark');
        root.classList.add(resolvedTheme);
      }
    },
    toggleTheme: (state) => {
      const newTheme = state.theme === 'light' ? 'dark' : 'light';
      const resolvedTheme = resolveTheme(newTheme);
      state.theme = newTheme;
      state.resolvedTheme = resolvedTheme;
      
      // Apply theme to document
      if (typeof document !== 'undefined') {
        const root = document.documentElement;
        root.classList.remove('light', 'dark');
        root.classList.add(resolvedTheme);
      }
    },
    setHydrated: (state, action: PayloadAction<boolean>) => {
      state.isHydrated = action.payload;
    },
    initializeTheme: (state) => {
      const resolvedTheme = resolveTheme(state.theme);
      state.resolvedTheme = resolvedTheme;
      state.isHydrated = true;
      
      // Apply theme to document on hydration
      if (typeof document !== 'undefined') {
        const root = document.documentElement;
        root.classList.remove('light', 'dark');
        root.classList.add(resolvedTheme);
      }
    },
  },
});

export const {
  setTheme,
  toggleTheme,
  setHydrated,
  initializeTheme,
} = themeSlice.actions;

export default themeSlice.reducer;
