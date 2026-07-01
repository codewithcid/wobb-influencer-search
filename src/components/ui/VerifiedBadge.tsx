import { BadgeCheck } from "lucide-react";
import { cn } from "@/lib/cn";

interface VerifiedBadgeProps {
  verified: boolean;
  className?: string;
  size?: number;
}

export function VerifiedBadge({
  verified,
  className,
  size = 16,
}: VerifiedBadgeProps) {
  if (!verified) return null;
  return (
    <BadgeCheck
      role="img"
      aria-label="Verified account"
      width={size}
      height={size}
      className={cn("inline-block shrink-0 text-sky-500", className)}
    />
  );
}
