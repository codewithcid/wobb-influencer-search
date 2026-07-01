import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import App from "./App";

/**
 * Smoke test: renders the whole app (router, shell, store, icons) to catch
 * runtime wiring errors — missing icon exports, bad hooks, provider issues, etc.
 */
describe("<App />", () => {
  it("renders the dashboard on the index route", async () => {
    render(<App />);
    expect(
      await screen.findByRole("heading", {
        name: /discover creators worth partnering with/i,
      }),
    ).toBeInTheDocument();

    // Platform tabs are present.
    expect(screen.getByRole("tab", { name: /instagram/i })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: /youtube/i })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: /tiktok/i })).toBeInTheDocument();

    // At least one profile card renders from the sample data.
    expect(screen.getAllByRole("article").length).toBeGreaterThan(0);
  });
});
