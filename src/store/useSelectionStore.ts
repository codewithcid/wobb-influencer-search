import { create } from "zustand";
import { persist } from "zustand/middleware";
import { useShallow } from "zustand/react/shallow";
import type { SelectedProfile } from "@/types";

interface SelectionState {
  /** Selected profiles, most-recently-added first. */
  items: SelectedProfile[];
  /** Add a profile. No-op if the user_id is already present (dedupe). */
  add: (profile: Omit<SelectedProfile, "addedAt">) => void;
  /** Remove a profile by user_id. */
  remove: (userId: string) => void;
  /** Add if absent, remove if present. Returns the resulting selected state. */
  toggle: (profile: Omit<SelectedProfile, "addedAt">) => boolean;
  /** Empty the entire list. */
  clear: () => void;
}

export const useSelectionStore = create<SelectionState>()(
  persist(
    (set, get) => ({
      items: [],

      add: (profile) =>
        set((state) => {
          if (state.items.some((p) => p.user_id === profile.user_id)) {
            return state; // duplicate — keep list unchanged
          }
          return {
            items: [{ ...profile, addedAt: Date.now() }, ...state.items],
          };
        }),

      remove: (userId) =>
        set((state) => ({
          items: state.items.filter((p) => p.user_id !== userId),
        })),

      toggle: (profile) => {
        const exists = get().items.some((p) => p.user_id === profile.user_id);
        if (exists) {
          get().remove(profile.user_id);
          return false;
        }
        get().add(profile);
        return true;
      },

      clear: () => set({ items: [] }),
    }),
    {
      name: "wobb.selected-profiles",
      version: 1,
      // Only persist the data, never the action functions.
      partialize: (state) => ({ items: state.items }),
    },
  ),
);

/* ---- Selector hooks (keep component subscriptions narrow) ---- */

/** The selected profiles array. */
export const useSelectedItems = () => useSelectionStore((s) => s.items);

/** Number of selected profiles (cheap primitive subscription). */
export const useSelectionCount = () => useSelectionStore((s) => s.items.length);

/** Whether a specific profile is currently selected. */
export const useIsSelected = (userId: string) =>
  useSelectionStore((s) => s.items.some((p) => p.user_id === userId));

/** Stable bag of actions — never triggers re-renders on data changes. */
export const useSelectionActions = () =>
  useSelectionStore(
    useShallow((s) => ({
      add: s.add,
      remove: s.remove,
      toggle: s.toggle,
      clear: s.clear,
    })),
  );
