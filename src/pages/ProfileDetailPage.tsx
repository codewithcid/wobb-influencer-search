import { Link, useParams, useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  BarChart3,
  ExternalLink,
  FileText,
  Heart,
  MessageCircle,
  Play,
  Users,
} from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { Avatar } from "@/components/ui/Avatar";
import { VerifiedBadge } from "@/components/ui/VerifiedBadge";
import { StatCard } from "@/components/ui/StatCard";
import { Skeleton } from "@/components/ui/Skeleton";
import { AddToListButton } from "@/components/profile/AddToListButton";
import { FollowerTrend } from "@/components/profile/FollowerTrend";
import { HashtagCloud } from "@/components/profile/HashtagCloud";
import { TopPosts } from "@/components/profile/TopPosts";
import { SimilarCreators } from "@/components/profile/SimilarCreators";
import { useProfile } from "@/hooks/useProfile";
import { getPlatform, isPlatform } from "@/data/platforms";
import { cn } from "@/lib/cn";
import {
  formatCompact,
  formatEngagementRate,
  formatNumber,
} from "@/lib/format";
import type { Platform } from "@/types";

function BackLink() {
  return (
    <Link
      to="/"
      className="text-muted hover:text-brand inline-flex items-center gap-1.5 text-sm font-medium transition-colors"
    >
      <ArrowLeft className="size-4" aria-hidden="true" />
      Back to search
    </Link>
  );
}

export function ProfileDetailPage() {
  const { username } = useParams<{ username: string }>();
  const [searchParams] = useSearchParams();
  const { status, data } = useProfile(username);

  const paramPlatform = searchParams.get("platform");

  if (status === "loading") {
    return (
      <AppShell>
        <BackLink />
        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
          <Skeleton className="size-28 rounded-full" />
          <div className="flex-1 space-y-3">
            <Skeleton className="h-7 w-56" />
            <Skeleton className="h-4 w-40" />
            <Skeleton className="h-10 w-36" />
          </div>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-24 rounded-2xl" />
          ))}
        </div>
      </AppShell>
    );
  }

  if (status !== "success" || !data) {
    return (
      <AppShell>
        <BackLink />
        <div className="mt-16 flex flex-col items-center text-center">
          <h1 className="text-2xl font-semibold">
            {status === "error"
              ? "Something went wrong"
              : "Profile not available"}
          </h1>
          <p className="text-muted mt-2 max-w-md">
            {status === "error"
              ? "We couldn't load this profile. Please try again."
              : `We don't have detailed data for @${username}. Only a few sample profiles include full details.`}
          </p>
          <Link
            to="/"
            className="bg-brand text-brand-contrast hover:bg-brand-strong mt-6 inline-flex items-center gap-2 rounded-xl px-4 py-2 font-medium"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to search
          </Link>
        </div>
      </AppShell>
    );
  }

  const user = data.data.user_profile;
  const platform: Platform =
    paramPlatform && isPlatform(paramPlatform)
      ? paramPlatform
      : user.type && isPlatform(user.type)
        ? user.type
        : "instagram";
  const platformConfig = getPlatform(platform);

  return (
    <AppShell>
      <BackLink />

      {/* Hero */}
      <section className="border-line bg-surface shadow-card mt-6 rounded-2xl border p-6">
        <div
          className={cn(
            "-mx-6 -mt-6 mb-6 h-24 rounded-t-2xl bg-gradient-to-r",
            platformConfig.gradient,
          )}
          aria-hidden="true"
        />
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end">
          <Avatar
            src={user.picture}
            alt={user.fullname}
            size={112}
            className="border-surface -mt-16 border-4 shadow-lg"
          />
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold tracking-tight">
                {user.fullname}
              </h1>
              <VerifiedBadge verified={user.is_verified} size={20} />
            </div>
            <p className="text-muted">
              @{user.username} ·{" "}
              <span className="capitalize">{platformConfig.label}</span>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <AddToListButton profile={user} platform={platform} size="md" />
            {user.url && (
              <a
                href={user.url}
                target="_blank"
                rel="noopener noreferrer"
                className="border-line bg-surface hover:bg-surface-muted inline-flex h-10 items-center gap-2 rounded-xl border px-4 text-sm font-medium"
              >
                View profile
                <ExternalLink className="size-4" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        {user.description && (
          <p className="text-content mt-5 max-w-2xl">{user.description}</p>
        )}
      </section>

      {/* Key stats */}
      <section className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        <StatCard
          label="Followers"
          value={formatCompact(user.followers)}
          icon={Users}
        />
        <StatCard
          label="Engagement"
          value={formatEngagementRate(user.engagement_rate)}
          icon={BarChart3}
        />
        {user.engagements !== undefined && (
          <StatCard
            label="Engagements"
            value={formatCompact(user.engagements)}
            icon={Heart}
          />
        )}
        {user.posts_count !== undefined && (
          <StatCard
            label="Posts"
            value={formatNumber(user.posts_count)}
            icon={FileText}
          />
        )}
        {user.avg_likes !== undefined && (
          <StatCard
            label="Avg likes"
            value={formatCompact(user.avg_likes)}
            icon={Heart}
          />
        )}
        {user.avg_comments !== undefined && (
          <StatCard
            label="Avg comments"
            value={formatCompact(user.avg_comments)}
            icon={MessageCircle}
          />
        )}
        {!!user.avg_views && (
          <StatCard
            label="Avg views"
            value={formatCompact(user.avg_views)}
            icon={Play}
          />
        )}
      </section>

      {/* Detail grid */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          {user.stat_history && <FollowerTrend history={user.stat_history} />}
          {user.top_posts && <TopPosts posts={user.top_posts} />}
        </div>
        <div className="space-y-6">
          {user.top_hashtags && <HashtagCloud tags={user.top_hashtags} />}
          {user.similar_users && <SimilarCreators users={user.similar_users} />}
        </div>
      </div>
    </AppShell>
  );
}
