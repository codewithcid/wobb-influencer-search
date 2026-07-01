import { useCallback } from "react";
import { Check, Plus } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { useIsSelected, useSelectionActions } from "@/store/useSelectionStore";
import type { Platform, SelectedProfile } from "@/types";

interface AddToListButtonProps {
  profile: Omit<SelectedProfile, "addedAt" | "platform">;
  platform: Platform;
  size?: "sm" | "md" | "lg";
  className?: string;
  /** Icon-only rendering for compact contexts like cards. */
  compact?: boolean;
}

export function AddToListButton({
  profile,
  platform,
  size = "sm",
  className,
  compact = false,
}: AddToListButtonProps) {
  const selected = useIsSelected(profile.user_id);
  const { toggle } = useSelectionActions();

  const handleClick = useCallback(() => {
    const nowSelected = toggle({ ...profile, platform });
    toast[nowSelected ? "success" : "message"](
      nowSelected
        ? `Added @${profile.username} to your list`
        : `Removed @${profile.username}`,
    );
  }, [toggle, profile, platform]);

  const label = selected ? "In list" : "Add to list";

  return (
    <Button
      variant={selected ? "secondary" : "primary"}
      size={size}
      onClick={handleClick}
      aria-pressed={selected}
      aria-label={
        selected
          ? `Remove @${profile.username} from your list`
          : `Add @${profile.username} to your list`
      }
      title={label}
      className={cn(
        selected && "border-brand/40 text-brand",
        compact && "px-0",
        compact && (size === "sm" ? "w-8" : "w-10"),
        className,
      )}
    >
      {selected ? (
        <Check className="size-4" aria-hidden="true" />
      ) : (
        <Plus className="size-4" aria-hidden="true" />
      )}
      {!compact && <span>{label}</span>}
    </Button>
  );
}
