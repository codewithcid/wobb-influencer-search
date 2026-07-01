import { TrendingDown, TrendingUp } from "lucide-react";
import { Sparkline } from "@/components/ui/Sparkline";
import { cn } from "@/lib/cn";
import { formatCompact } from "@/lib/format";
import type { StatHistoryPoint } from "@/types";

export function FollowerTrend({ history }: { history: StatHistoryPoint[] }) {
  if (history.length < 2) return null;

  const followers = history.map((h) => h.followers);
  const first = followers[0];
  const last = followers[followers.length - 1];
  const change = first ? ((last - first) / first) * 100 : 0;
  const positive = change >= 0;

  return (
    <section className="border-line bg-surface shadow-card rounded-2xl border p-5">
      <div className="flex items-baseline justify-between">
        <div>
          <h2 className="text-subtle text-sm font-medium tracking-wide uppercase">
            Follower growth
          </h2>
          <p className="mt-1 text-2xl font-semibold tabular-nums">
            {formatCompact(last)}
          </p>
        </div>
        <span
          className={cn(
            "flex items-center gap-1 rounded-full px-2 py-1 text-sm font-medium",
            positive
              ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
              : "bg-red-500/10 text-red-600 dark:text-red-400",
          )}
        >
          {positive ? (
            <TrendingUp className="size-4" aria-hidden="true" />
          ) : (
            <TrendingDown className="size-4" aria-hidden="true" />
          )}
          {positive ? "+" : ""}
          {change.toFixed(1)}%
        </span>
      </div>
      <Sparkline
        data={followers}
        width={480}
        height={72}
        className="mt-4 h-18 w-full"
        ariaLabel={`Follower growth from ${history[0].month} to ${history[history.length - 1].month}`}
      />
      <div className="text-subtle mt-2 flex justify-between text-xs">
        <span>{history[0].month}</span>
        <span>{history[history.length - 1].month}</span>
      </div>
    </section>
  );
}
