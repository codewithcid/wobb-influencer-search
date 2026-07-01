import { Search, X } from "lucide-react";
import { cn } from "@/lib/cn";

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export function SearchInput({
  value,
  onChange,
  placeholder = "Search by username or name…",
  className,
}: SearchInputProps) {
  return (
    <div className={cn("relative w-full", className)}>
      <Search
        aria-hidden="true"
        className="text-subtle pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2"
      />
      <input
        type="search"
        role="searchbox"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label="Search influencers"
        className={cn(
          "border-line bg-surface h-11 w-full rounded-xl border pr-10 pl-10 text-sm",
          "text-content placeholder:text-subtle",
          "focus:border-brand focus-visible:ring-brand/40 focus:outline-none focus-visible:ring-2",
          "[&::-webkit-search-cancel-button]:appearance-none",
        )}
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear search"
          className="text-subtle hover:bg-surface-muted hover:text-content absolute top-1/2 right-2 flex size-7 -translate-y-1/2 items-center justify-center rounded-lg"
        >
          <X className="size-4" />
        </button>
      )}
    </div>
  );
}
