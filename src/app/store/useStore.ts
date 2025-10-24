import { create } from "zustand";

interface Store {
  user: any;
  setUser: (user: any) => void;
  theme: "light" | "dark";
  toggleTheme: () => void;
}

export const useStore = create<Store>((set) => ({
  user: null,
  setUser: (user) => set({ user }),
  theme: "light",
  toggleTheme: () =>
    set((state) => ({ theme: state.theme === "light" ? "dark" : "light" })),
}));
