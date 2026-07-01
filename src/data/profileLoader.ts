import type { ProfileDetailResponse } from "@/types";

/**
 * Lazily import per-username profile JSON. Vite code-splits each file so the
 * detail data is only fetched when a profile is actually opened.
 */
const profileModules = import.meta.glob<{ default: ProfileDetailResponse }>(
  "../assets/data/profiles/*.json",
);

/** Usernames that have a detailed profile file available. */
export const AVAILABLE_PROFILES = new Set(
  Object.keys(profileModules).map((path) =>
    path
      .split("/")
      .pop()!
      .replace(/\.json$/, ""),
  ),
);

export async function loadProfileByUsername(
  username: string,
): Promise<ProfileDetailResponse | null> {
  const loader = profileModules[`../assets/data/profiles/${username}.json`];
  if (!loader) return null;

  const module = await loader();
  return module.default ?? (module as unknown as ProfileDetailResponse);
}
