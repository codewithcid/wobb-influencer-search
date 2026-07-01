import { cn } from "@/lib/cn";
import { PLATFORMS } from "@/data/platforms";
import type { Platform } from "@/types";

interface PlatformTabsProps {
  selected: Platform;
  onChange: (platform: Platform) => void;
  counts?: Record<Platform, number>;
}

export function PlatformTabs({
  selected,
  onChange,
  counts,
}: PlatformTabsProps) {
  return (
    <div
      role="tablist"
      aria-label="Filter by platform"
      className="border-line bg-surface inline-flex gap-1 rounded-2xl border p-1 shadow-sm"
    >
      {PLATFORMS.map((platform) => {
        const isActive = selected === platform.id;
        return (
          <button
            key={platform.id}
            role="tab"
            type="button"
            aria-selected={isActive}
            onClick={() => onChange(platform.id)}
            className={cn(
              "relative rounded-xl px-4 py-2 text-sm font-medium transition-colors",
              isActive
                ? "text-brand-contrast"
                : "text-muted hover:text-content",
            )}
          >
            {isActive && (
              <span
                aria-hidden="true"
                className={cn(
                  "absolute inset-0 rounded-xl bg-gradient-to-r",
                  platform.gradient,
                )}
              />
            )}
            <span className="relative flex items-center gap-2">
              {platform.label}
              {counts && (
                <span
                  className={cn(
                    "rounded-full px-1.5 py-0.5 text-xs tabular-nums",
                    isActive ? "bg-white/25" : "bg-surface-muted text-subtle",
                  )}
                >
                  {counts[platform.id]}
                </span>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}
