import { beforeEach, describe, expect, it } from "vitest";
import { useSelectionStore } from "./useSelectionStore";
import type { SelectedProfile } from "@/types";

const sample: Omit<SelectedProfile, "addedAt"> = {
  user_id: "1",
  username: "cristiano",
  fullname: "Cristiano Ronaldo",
  picture: "",
  is_verified: true,
  followers: 100,
  platform: "instagram",
};

const other: Omit<SelectedProfile, "addedAt"> = {
  ...sample,
  user_id: "2",
  username: "leomessi",
};

const { add, remove, toggle, clear } = useSelectionStore.getState();

beforeEach(() => {
  clear();
});

describe("useSelectionStore", () => {
  it("adds a profile", () => {
    add(sample);
    expect(useSelectionStore.getState().items).toHaveLength(1);
    expect(useSelectionStore.getState().items[0].addedAt).toBeTypeOf("number");
  });

  it("prevents duplicate entries", () => {
    add(sample);
    add(sample);
    expect(useSelectionStore.getState().items).toHaveLength(1);
  });

  it("removes a profile by id", () => {
    add(sample);
    add(other);
    remove("1");
    const { items } = useSelectionStore.getState();
    expect(items).toHaveLength(1);
    expect(items[0].user_id).toBe("2");
  });

  it("toggles selection on and off", () => {
    expect(toggle(sample)).toBe(true);
    expect(useSelectionStore.getState().items).toHaveLength(1);
    expect(toggle(sample)).toBe(false);
    expect(useSelectionStore.getState().items).toHaveLength(0);
  });

  it("adds most-recent first", () => {
    add(sample);
    add(other);
    expect(useSelectionStore.getState().items[0].user_id).toBe("2");
  });

  it("persists items to localStorage", () => {
    add(sample);
    const stored = localStorage.getItem("wobb.selected-profiles");
    expect(stored).toBeTruthy();
    expect(JSON.parse(stored!).state.items).toHaveLength(1);
  });

  it("clears the list", () => {
    add(sample);
    add(other);
    clear();
    expect(useSelectionStore.getState().items).toHaveLength(0);
  });
});
