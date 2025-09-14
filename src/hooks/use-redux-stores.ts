import { useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
  setLoading as setAppLoading,
  toggleSidebar,
  setSidebarOpen,
  addNotification,
  removeNotification,
  clearNotifications,
} from '@/store/app-slice';
import {
  setTheme,
  toggleTheme as toggleThemeAction,
  setHydrated,
  initializeTheme,
} from '@/store/theme-slice';
import {
  setUser,
  setLoading as setUserLoading,
  logout,
  updateUser,
} from '@/store/user-slice';

// App store hooks
export const useAppLoading = () => {
  const isLoading = useAppSelector((state) => state.app.isLoading);
  const dispatch = useAppDispatch();
  
  const setLoading = useCallback((loading: boolean) => {
    dispatch(setAppLoading(loading));
  }, [dispatch]);
  
  return { isLoading, setLoading };
};

export const useAppSidebar = () => {
  const isOpen = useAppSelector((state) => state.app.sidebarOpen);
  const dispatch = useAppDispatch();
  
  const toggle = useCallback(() => {
    dispatch(toggleSidebar());
  }, [dispatch]);
  
  const setOpen = useCallback((open: boolean) => {
    dispatch(setSidebarOpen(open));
  }, [dispatch]);
  
  return { isOpen, toggle, setOpen };
};

export const useAppNotifications = () => {
  const notifications = useAppSelector((state) => state.app.notifications);
  const dispatch = useAppDispatch();
  
  const add = useCallback((notification: Omit<typeof notifications[0], 'id' | 'timestamp'>) => {
    dispatch(addNotification(notification));
  }, [dispatch]);
  
  const remove = useCallback((id: string) => {
    dispatch(removeNotification(id));
  }, [dispatch]);
  
  const clear = useCallback(() => {
    dispatch(clearNotifications());
  }, [dispatch]);
  
  return { notifications, addNotification: add, removeNotification: remove, clearNotifications: clear };
};

// Theme store hooks
export const useTheme = () => {
  const theme = useAppSelector((state) => state.theme.theme);
  const resolvedTheme = useAppSelector((state) => state.theme.resolvedTheme);
  const isHydrated = useAppSelector((state) => state.theme.isHydrated);
  const dispatch = useAppDispatch();
  
  const setThemeAction = useCallback((theme: 'light' | 'dark' | 'system') => {
    dispatch(setTheme(theme));
  }, [dispatch]);
  
  const toggleThemeAction = useCallback(() => {
    dispatch(toggleThemeAction());
  }, [dispatch]);
  
  const setHydratedAction = useCallback((hydrated: boolean) => {
    dispatch(setHydrated(hydrated));
  }, [dispatch]);
  
  const initializeThemeAction = useCallback(() => {
    dispatch(initializeTheme());
  }, [dispatch]);
  
  return { 
    theme, 
    resolvedTheme, 
    isHydrated, 
    setTheme: setThemeAction, 
    toggleTheme: toggleThemeAction,
    setHydrated: setHydratedAction,
    initializeTheme: initializeThemeAction,
  };
};

// User store hooks
export const useUser = () => {
  const user = useAppSelector((state) => state.user.user);
  const isAuthenticated = useAppSelector((state) => state.user.isAuthenticated);
  const isLoading = useAppSelector((state) => state.user.isLoading);
  const dispatch = useAppDispatch();
  
  const setUserAction = useCallback((user: typeof user) => {
    dispatch(setUser(user));
  }, [dispatch]);
  
  const setLoadingAction = useCallback((loading: boolean) => {
    dispatch(setUserLoading(loading));
  }, [dispatch]);
  
  const logoutAction = useCallback(() => {
    dispatch(logout());
  }, [dispatch]);
  
  const updateUserAction = useCallback((updates: Partial<typeof user>) => {
    dispatch(updateUser(updates));
  }, [dispatch]);
  
  return { 
    user, 
    isAuthenticated, 
    isLoading, 
    setUser: setUserAction, 
    setLoading: setLoadingAction,
    logout: logoutAction, 
    updateUser: updateUserAction,
  };
};