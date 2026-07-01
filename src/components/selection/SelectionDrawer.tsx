import { useEffect } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ListChecks, Trash2, X } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { VerifiedBadge } from "@/components/ui/VerifiedBadge";
import { Button } from "@/components/ui/Button";
import { getPlatform } from "@/data/platforms";
import { formatCompact } from "@/lib/format";
import {
  useSelectedItems,
  useSelectionActions,
} from "@/store/useSelectionStore";

interface SelectionDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function SelectionDrawer({ open, onClose }: SelectionDrawerProps) {
  const items = useSelectedItems();
  const { remove, clear } = useSelectionActions();

  // Close on Escape and lock body scroll while open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Selected influencers"
            className="border-line bg-surface shadow-pop fixed top-0 right-0 z-50 flex h-dvh w-full max-w-md flex-col border-l"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
          >
            <header className="border-line flex items-center justify-between border-b px-5 py-4">
              <div className="flex items-center gap-2">
                <ListChecks className="text-brand size-5" aria-hidden="true" />
                <h2 className="text-lg font-semibold">
                  Your list
                  <span className="bg-brand-soft text-brand ml-2 rounded-full px-2 py-0.5 text-sm tabular-nums">
                    {items.length}
                  </span>
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close list"
                className="text-muted hover:bg-surface-muted hover:text-content flex size-9 items-center justify-center rounded-lg"
              >
                <X className="size-5" />
              </button>
            </header>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
                <ListChecks
                  className="text-subtle mb-3 size-10"
                  aria-hidden="true"
                />
                <p className="font-medium">Your list is empty</p>
                <p className="text-muted mt-1 text-sm">
                  Add influencers from the dashboard to build a shortlist. It
                  stays saved even after you refresh.
                </p>
              </div>
            ) : (
              <ul className="flex-1 space-y-2 overflow-y-auto p-4">
                {items.map((item) => {
                  const platform = getPlatform(item.platform);
                  return (
                    <li
                      key={item.user_id}
                      className="border-line bg-canvas flex items-center gap-3 rounded-xl border p-3"
                    >
                      <Avatar
                        src={item.picture}
                        alt={item.fullname}
                        size={40}
                      />
                      <div className="min-w-0 flex-1">
                        <Link
                          to={`/profile/${item.username}?platform=${item.platform}`}
                          onClick={onClose}
                          className="hover:text-brand flex items-center gap-1 truncate font-medium"
                        >
                          <span className="truncate">@{item.username}</span>
                          <VerifiedBadge
                            verified={item.is_verified}
                            size={14}
                          />
                        </Link>
                        <p className="text-muted truncate text-xs">
                          {formatCompact(item.followers)} · {platform.label}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => remove(item.user_id)}
                        aria-label={`Remove @${item.username}`}
                        className="text-subtle flex size-8 items-center justify-center rounded-lg hover:bg-red-500/10 hover:text-red-500"
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}

            {items.length > 0 && (
              <footer className="border-line border-t p-4">
                <Button
                  variant="danger"
                  className="w-full"
                  onClick={clear}
                  size="md"
                >
                  <Trash2 className="size-4" aria-hidden="true" />
                  Clear all
                </Button>
              </footer>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
