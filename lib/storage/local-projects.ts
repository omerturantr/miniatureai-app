"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { MiniatureProject } from "@/types/miniature";

type ProjectStore = {
  hasHydrated: boolean;
  projects: MiniatureProject[];
  addProject: (project: MiniatureProject) => void;
  removeProject: (id: string) => void;
  getProject: (id: string) => MiniatureProject | undefined;
  setHasHydrated: (value: boolean) => void;
};

export const useProjectStore = create<ProjectStore>()(
  persist(
    (set, get) => ({
      hasHydrated: false,
      projects: [],
      setHasHydrated: (value) => set({ hasHydrated: value }),
      addProject: (project) =>
        set((state) => ({
          projects: [project, ...state.projects.filter((item) => item.id !== project.id)].slice(0, 12),
        })),
      removeProject: (id) =>
        set((state) => ({
          projects: state.projects.filter((project) => project.id !== id),
        })),
      getProject: (id) => get().projects.find((project) => project.id === id),
    }),
    {
      name: "miniatureai-projects",
      storage: createJSONStorage(() => localStorage),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    },
  ),
);
