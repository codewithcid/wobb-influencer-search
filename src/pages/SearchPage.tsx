import { useMemo, useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { PlatformTabs } from "@/components/profile/PlatformTabs";
import { SearchInput } from "@/components/profile/SearchInput";
import { ProfileGrid } from "@/components/profile/ProfileGrid";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import { extractProfiles, filterProfiles } from "@/data/search";
import { PLATFORMS } from "@/data/platforms";
import type { Platform } from "@/types";

export function SearchPage() {
  const [platform, setPlatform] = useState<Platform>("instagram");
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebouncedValue(query, 200);

  // Extract once per platform (data is static) rather than on every render.
  const allProfiles = useMemo(() => extractProfiles(platform), [platform]);

  const filtered = useMemo(
    () => filterProfiles(allProfiles, debouncedQuery),
    [allProfiles, debouncedQuery],
  );

  // Result counts per platform for the tab badges.
  const counts = useMemo(
    () =>
      Object.fromEntries(
        PLATFORMS.map((p) => [p.id, extractProfiles(p.id).length]),
      ) as Record<Platform, number>,
    [],
  );

  return (
    <AppShell>
      <section className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Discover creators worth partnering with
        </h1>
        <p className="text-muted mt-2 max-w-2xl">
          Search verified influencers across Instagram, YouTube and TikTok, dig
          into their engagement, and shortlist the ones you love.
        </p>
      </section>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <PlatformTabs
          selected={platform}
          onChange={(p) => {
            setPlatform(p);
            setQuery("");
          }}
          counts={counts}
        />
        <SearchInput
          value={query}
          onChange={setQuery}
          className="sm:max-w-sm"
        />
      </div>

      <p className="text-muted mt-5 text-sm" aria-live="polite" role="status">
        Showing{" "}
        <span className="text-content font-semibold">{filtered.length}</span> of{" "}
        {allProfiles.length} creators on{" "}
        {PLATFORMS.find((p) => p.id === platform)?.label}
      </p>

      <div className="mt-4">
        <ProfileGrid
          profiles={filtered}
          platform={platform}
          query={debouncedQuery}
        />
      </div>
    </AppShell>
  );
}
