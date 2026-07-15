import { create } from "zustand";

// Theme lives in ThemeProvider (React Context + localStorage), not here — it was
// previously duplicated in this store but never read from it. Zustand is reserved
// for UI state that isn't already owned by a more specific provider or server cache.
interface UIState {
  mobileNavOpen: boolean;
  openMobileNav: () => void;
  closeMobileNav: () => void;
  toggleMobileNav: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  mobileNavOpen: false,
  openMobileNav: () => set({ mobileNavOpen: true }),
  closeMobileNav: () => set({ mobileNavOpen: false }),
  toggleMobileNav: () => set((s) => ({ mobileNavOpen: !s.mobileNavOpen })),
}));
