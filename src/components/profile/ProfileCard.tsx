import { memo } from "react";
import { Link } from "react-router-dom";
import { Avatar } from "@/components/ui/Avatar";
import { VerifiedBadge } from "@/components/ui/VerifiedBadge";
import { AddToListButton } from "./AddToListButton";
import { getPlatform } from "@/data/platforms";
import { cn } from "@/lib/cn";
import { formatCompact, formatEngagementRate } from "@/lib/format";
import type { Platform, UserProfileSummary } from "@/types";

interface ProfileCardProps {
  profile: UserProfileSummary;
  platform: Platform;
}

function ProfileCardComponent({ profile, platform }: ProfileCardProps) {
  const platformConfig = getPlatform(platform);

  return (
    <article
      className={cn(
        "group border-line bg-surface relative flex flex-col rounded-2xl border p-5",
        "shadow-card hover:shadow-pop transition-all duration-200 hover:-translate-y-0.5",
        "focus-within:ring-brand/50 focus-within:ring-2",
      )}
    >
      {/* Platform accent strip */}
      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-x-0 top-0 h-1 rounded-t-2xl bg-gradient-to-r opacity-80",
          platformConfig.gradient,
        )}
      />

      <div className="flex items-start gap-3">
        <Avatar src={profile.picture} alt={profile.fullname} size={56} />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1">
            {/* Stretched link makes the whole card clickable without nesting a
                button inside an anchor. */}
            <Link
              to={`/profile/${profile.username}?platform=${platform}`}
              className="text-content hover:text-brand truncate font-semibold after:absolute after:inset-0"
            >
              @{profile.username}
            </Link>
            <VerifiedBadge verified={profile.is_verified} />
          </div>
          <p className="text-muted truncate text-sm">{profile.fullname}</p>
        </div>
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-2">
        <div className="bg-surface-muted rounded-xl px-3 py-2">
          <dt className="text-subtle text-xs">Followers</dt>
          <dd className="font-semibold tabular-nums">
            {formatCompact(profile.followers)}
          </dd>
        </div>
        <div className="bg-surface-muted rounded-xl px-3 py-2">
          <dt className="text-subtle text-xs">Engagement</dt>
          <dd className="font-semibold tabular-nums">
            {formatEngagementRate(profile.engagement_rate)}
          </dd>
        </div>
      </dl>

      <div className="relative z-10 mt-4 flex justify-end">
        <AddToListButton profile={profile} platform={platform} />
      </div>
    </article>
  );
}

/** Memoised: cards only re-render when their own profile/platform changes. */
export const ProfileCard = memo(ProfileCardComponent);
