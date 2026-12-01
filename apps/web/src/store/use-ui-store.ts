"use client";

import { createAppStore } from "@repo/core/store";

type UiState = {
  isNavOpen: boolean;
  toggleNav: () => void;
};

export const useUiStore = createAppStore<UiState>((set) => ({
  isNavOpen: false,
  toggleNav: () => set((state) => ({ isNavOpen: !state.isNavOpen })),
}));
