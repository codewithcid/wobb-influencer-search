import { useState } from "react";
import { cn } from "@/lib/cn";

interface AvatarProps {
  src: string;
  alt: string;
  size?: number;
  className?: string;
}

/**
 * Avatar with a graceful fallback: the sample data points at a remote image
 * host that may fail to load, so we swap to a monogram instead of a broken img.
 */
export function Avatar({ src, alt, size = 48, className }: AvatarProps) {
  const [failed, setFailed] = useState(false);
  const initial = alt.trim().charAt(0).toUpperCase() || "?";

  return (
    <div
      className={cn(
        "bg-surface-muted relative shrink-0 overflow-hidden rounded-full",
        className,
      )}
      style={{ width: size, height: size }}
    >
      {failed ? (
        <span
          aria-hidden="true"
          className="bg-brand-soft text-brand flex h-full w-full items-center justify-center font-semibold"
          style={{ fontSize: size * 0.4 }}
        >
          {initial}
        </span>
      ) : (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
        />
      )}
    </div>
  );
}
