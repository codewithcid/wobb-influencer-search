import { describe, expect, it } from "vitest";
import { extractProfiles, filterProfiles } from "./search";
import type { UserProfileSummary } from "@/types";

const profiles: UserProfileSummary[] = [
  {
    user_id: "1",
    username: "cristiano",
    fullname: "Cristiano Ronaldo",
    url: "",
    picture: "",
    is_verified: true,
    followers: 100,
  },
  {
    user_id: "2",
    username: "leomessi",
    fullname: "Leo Messi",
    url: "",
    picture: "",
    is_verified: true,
    followers: 50,
  },
];

describe("filterProfiles", () => {
  it("matches usernames case-insensitively (starter bug regression)", () => {
    // The starter matched usernames case-sensitively; "Cristiano" missed
    // the "cristiano" handle.
    expect(filterProfiles(profiles, "Cristiano")).toHaveLength(1);
    expect(filterProfiles(profiles, "CRISTIANO")[0].username).toBe("cristiano");
  });

  it("matches full names case-insensitively", () => {
    expect(filterProfiles(profiles, "messi")).toHaveLength(1);
  });

  it("trims whitespace and returns all for empty query", () => {
    expect(filterProfiles(profiles, "   ")).toHaveLength(2);
    expect(filterProfiles(profiles, "")).toHaveLength(2);
  });

  it("returns an empty list when nothing matches", () => {
    expect(filterProfiles(profiles, "zzz")).toHaveLength(0);
  });
});

describe("extractProfiles", () => {
  it("returns a non-empty list for each platform", () => {
    expect(extractProfiles("instagram").length).toBeGreaterThan(0);
    expect(extractProfiles("youtube").length).toBeGreaterThan(0);
    expect(extractProfiles("tiktok").length).toBeGreaterThan(0);
  });
});
