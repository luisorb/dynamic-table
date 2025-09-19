import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useTableStore = create(
  persist(
    (set) => ({
      currentPage: 1,
      viewMode: "pagination", // 'pagination' o 'infinite'

      setCurrentPage: (page) => set({ currentPage: page }),
      setViewMode: (mode) => set({ viewMode: mode }),
    }),
    {
      name: "table-storage",
      getStorage: () => localStorage,
    }
  )
);
