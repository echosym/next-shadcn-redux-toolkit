import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

interface AppState {
  isLoading: boolean;
  sidebarOpen: boolean;
  notifications: Array<{
    id: string;
    message: string;
    type: 'success' | 'error' | 'warning' | 'info';
    timestamp: number;
  }>;
}

interface AppActions {
  setLoading: (loading: boolean) => void;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  addNotification: (notification: Omit<AppState['notifications'][0], 'id' | 'timestamp'>) => void;
  removeNotification: (id: string) => void;
  clearNotifications: () => void;
}

type AppStore = AppState & AppActions;

export const useAppStore = create<AppStore>()(
  devtools(
    (set, get) => ({
      // State
      isLoading: false,
      sidebarOpen: false,
      notifications: [],

      // Actions
      setLoading: (loading) => set({ isLoading: loading }, false, 'setLoading'),
      
      toggleSidebar: () => set(
        (state) => ({ sidebarOpen: !state.sidebarOpen }),
        false,
        'toggleSidebar'
      ),
      
      setSidebarOpen: (open) => set({ sidebarOpen: open }, false, 'setSidebarOpen'),
      
      addNotification: (notification) => set(
        (state) => ({
          notifications: [
            ...state.notifications,
            {
              ...notification,
              id: crypto.randomUUID(),
              timestamp: Date.now(),
            },
          ],
        }),
        false,
        'addNotification'
      ),
      
      removeNotification: (id) => set(
        (state) => ({
          notifications: state.notifications.filter((n) => n.id !== id),
        }),
        false,
        'removeNotification'
      ),
      
      clearNotifications: () => set({ notifications: [] }, false, 'clearNotifications'),
    }),
    {
      name: 'app-store',
      skipHydration: true,
    }
  )
);
