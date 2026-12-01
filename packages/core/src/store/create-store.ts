import { create, type StateCreator } from "zustand";

export const createAppStore = <T>(initializer: StateCreator<T>) => create<T>()(initializer);
