import { Link } from "react-router-dom";
import { ListChecks, Moon, Sparkles, Sun } from "lucide-react";
import { cn } from "@/lib/cn";
import { useSelectionCount } from "@/store/useSelectionStore";
import { useThemeStore } from "@/hooks/useTheme";

interface HeaderProps {
  onOpenList: () => void;
}

export function Header({ onOpenList }: HeaderProps) {
  const count = useSelectionCount();
  const { theme, toggle } = useThemeStore();

  return (
    <header className="border-line bg-canvas/80 sticky top-0 z-30 border-b backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          to="/"
          className="flex items-center gap-2 font-semibold tracking-tight"
        >
          <span className="from-brand to-brand-strong flex size-8 items-center justify-center rounded-xl bg-gradient-to-br text-white">
            <Sparkles className="size-4" aria-hidden="true" />
          </span>
          <span className="text-lg">
            Creator<span className="text-brand">Scout</span>
          </span>
        </Link>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggle}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            className="border-line bg-surface text-muted hover:text-content flex size-10 items-center justify-center rounded-xl border transition-colors"
          >
            {theme === "dark" ? (
              <Sun className="size-5" />
            ) : (
              <Moon className="size-5" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenList}
            className="border-line bg-surface hover:bg-surface-muted relative flex h-10 items-center gap-2 rounded-xl border px-3 text-sm font-medium transition-colors"
            aria-label={`Open your list (${count} selected)`}
          >
            <ListChecks className="text-brand size-5" aria-hidden="true" />
            <span className="hidden sm:inline">My list</span>
            <span
              className={cn(
                "flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-xs font-semibold tabular-nums",
                count > 0
                  ? "bg-brand text-brand-contrast"
                  : "bg-surface-muted text-subtle",
              )}
            >
              {count}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
