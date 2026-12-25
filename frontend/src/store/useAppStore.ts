import { create } from "zustand";

type AppUser = {
  name?: string;
  email?: string;
};

type AppState = {
  user: AppUser | null;
  setUser: (user: AppUser | null) => void;

  sidebarOpen: boolean;
  toggleSidebar: () => void;

  loading: boolean;
  setLoading: (val: boolean) => void;
};

export const useAppStore = create<AppState>((set) => ({
  user: null,
  setUser: (user) => set({ user }),

  sidebarOpen: true,
  toggleSidebar: () =>
    set((state) => ({ sidebarOpen: !state.sidebarOpen })),

  loading: false,
  setLoading: (val) => set({ loading: val }),
}));