import instagramData from "@/assets/data/search/instagram.json";
import youtubeData from "@/assets/data/search/youtube.json";
import tiktokData from "@/assets/data/search/tiktok.json";
import type { Platform, SearchData, UserProfileSummary } from "@/types";

const platformData: Record<Platform, SearchData> = {
  instagram: instagramData as SearchData,
  youtube: youtubeData as SearchData,
  tiktok: tiktokData as SearchData,
};

export function getSearchData(platform: Platform): SearchData {
  return platformData[platform];
}

export function extractProfiles(platform: Platform): UserProfileSummary[] {
  return getSearchData(platform).accounts.map(
    (item) => item.account.user_profile,
  );
}

/**
 * Case-insensitive, trimmed search across username and full name.
 * The starter matched usernames case-sensitively (`p.username.includes(query)`)
 * while lower-casing full names — so "Cristiano" matched the name but not the
 * "cristiano" handle. Both sides are normalised here.
 */
export function filterProfiles(
  profiles: UserProfileSummary[],
  query: string,
): UserProfileSummary[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return profiles;

  return profiles.filter(
    (p) =>
      p.username.toLowerCase().includes(normalized) ||
      p.fullname.toLowerCase().includes(normalized),
  );
}
