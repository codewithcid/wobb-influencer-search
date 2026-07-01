import { beforeEach, describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AddToListButton } from "./AddToListButton";
import { useSelectionStore } from "@/store/useSelectionStore";

const profile = {
  user_id: "1",
  username: "cristiano",
  fullname: "Cristiano Ronaldo",
  picture: "",
  is_verified: true,
  followers: 100,
  url: "",
};

beforeEach(() => useSelectionStore.getState().clear());

describe("<AddToListButton />", () => {
  it("toggles selection and reflects state via aria-pressed", async () => {
    const user = userEvent.setup();
    render(<AddToListButton profile={profile} platform="instagram" />);

    const button = screen.getByRole("button");
    expect(button).toHaveAttribute("aria-pressed", "false");

    await user.click(button);
    expect(button).toHaveAttribute("aria-pressed", "true");
    expect(useSelectionStore.getState().items).toHaveLength(1);

    await user.click(button);
    expect(button).toHaveAttribute("aria-pressed", "false");
    expect(useSelectionStore.getState().items).toHaveLength(0);
  });
});
