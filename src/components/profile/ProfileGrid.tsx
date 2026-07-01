import { motion } from "framer-motion";
import { SearchX } from "lucide-react";
import { ProfileCard } from "./ProfileCard";
import { Skeleton } from "@/components/ui/Skeleton";
import type { Platform, UserProfileSummary } from "@/types";

interface ProfileGridProps {
  profiles: UserProfileSummary[];
  platform: Platform;
  loading?: boolean;
  query?: string;
}

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.04 } },
};

const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.25 } },
};

export function ProfileGrid({
  profiles,
  platform,
  loading = false,
  query,
}: ProfileGridProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="border-line bg-surface shadow-card rounded-2xl border p-5"
          >
            <div className="flex gap-3">
              <Skeleton className="size-14 rounded-full" />
              <div className="flex-1 space-y-2 pt-1">
                <Skeleton className="h-4 w-2/3" />
                <Skeleton className="h-3 w-1/2" />
              </div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <Skeleton className="h-12" />
              <Skeleton className="h-12" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (profiles.length === 0) {
    return (
      <div className="border-line bg-surface/50 flex flex-col items-center justify-center rounded-2xl border border-dashed px-6 py-16 text-center">
        <SearchX className="text-subtle mb-3 size-10" aria-hidden="true" />
        <h3 className="text-lg font-semibold">No influencers found</h3>
        <p className="text-muted mt-1 max-w-sm text-sm">
          {query
            ? `Nothing matches “${query}” on ${platform}. Try a different search or platform.`
            : `No profiles available for ${platform}.`}
        </p>
      </div>
    );
  }

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
    >
      {profiles.map((profile) => (
        <motion.div key={profile.user_id} variants={item}>
          <ProfileCard profile={profile} platform={platform} />
        </motion.div>
      ))}
    </motion.div>
  );
}
