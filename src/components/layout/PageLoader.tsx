import { Loader2 } from "lucide-react";

/** Full-height fallback shown while a lazily-loaded route chunk resolves. */
export function PageLoader() {
  return (
    <div
      role="status"
      aria-label="Loading"
      className="bg-canvas text-brand flex min-h-dvh items-center justify-center"
    >
      <Loader2 className="size-8 animate-spin" aria-hidden="true" />
    </div>
  );
}
