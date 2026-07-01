import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";

interface StatCardProps {
  label: string;
  value: string;
  icon?: LucideIcon;
  className?: string;
}

export function StatCard({
  label,
  value,
  icon: Icon,
  className,
}: StatCardProps) {
  return (
    <div
      className={cn(
        "border-line bg-surface shadow-card rounded-2xl border p-4",
        className,
      )}
    >
      <div className="text-subtle flex items-center gap-2">
        {Icon && <Icon className="size-4" aria-hidden="true" />}
        <span className="text-xs font-medium tracking-wide uppercase">
          {label}
        </span>
      </div>
      <p className="text-content mt-1 text-2xl font-semibold tabular-nums">
        {value}
      </p>
    </div>
  );
}
