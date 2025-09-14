import { useAppStore } from '@/store/app-store';
import { useThemeStore } from '@/store/theme-store';
import { useUserStore } from '@/store/user-store';
import { useCallback } from 'react';

// Re-export all store hooks for convenience
export { useAppStore, useThemeStore, useUserStore };

// Custom hooks for specific store slices with memoization
export const useAppLoading = () => useAppStore((state) => state.isLoading);

export const useAppSidebar = () => {
  const isOpen = useAppStore((state) => state.sidebarOpen);
  const toggle = useAppStore((state) => state.toggleSidebar);
  const setOpen = useAppStore((state) => state.setSidebarOpen);
  
  return { isOpen, toggle, setOpen };
};

export const useAppNotifications = () => {
  const notifications = useAppStore((state) => state.notifications);
  const add = useAppStore((state) => state.addNotification);
  const remove = useAppStore((state) => state.removeNotification);
  const clear = useAppStore((state) => state.clearNotifications);
  
  return { notifications, add, remove, clear };
};

export const useTheme = () => {
  const theme = useThemeStore((state) => state.theme);
  const resolvedTheme = useThemeStore((state) => state.resolvedTheme);
  const isHydrated = useThemeStore((state) => state.isHydrated);
  const setTheme = useThemeStore((state) => state.setTheme);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);
  
  return { theme, resolvedTheme, isHydrated, setTheme, toggleTheme };
};

export const useUser = () => {
  const user = useUserStore((state) => state.user);
  const isAuthenticated = useUserStore((state) => state.isAuthenticated);
  const isLoading = useUserStore((state) => state.isLoading);
  const setUser = useUserStore((state) => state.setUser);
  const logout = useUserStore((state) => state.logout);
  const updateUser = useUserStore((state) => state.updateUser);
  
  return { user, isAuthenticated, isLoading, setUser, logout, updateUser };
};
