import { Link } from "react-router-dom";
import { Compass } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";

export function NotFoundPage() {
  return (
    <AppShell>
      <div className="flex min-h-[50vh] flex-col items-center justify-center text-center">
        <Compass className="text-subtle mb-4 size-12" aria-hidden="true" />
        <h1 className="text-3xl font-bold">Page not found</h1>
        <p className="text-muted mt-2">
          The page you're looking for doesn't exist.
        </p>
        <Link
          to="/"
          className="bg-brand text-brand-contrast hover:bg-brand-strong mt-6 rounded-xl px-5 py-2.5 font-medium"
        >
          Go to dashboard
        </Link>
      </div>
    </AppShell>
  );
}
