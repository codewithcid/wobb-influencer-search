import { useState, type ReactNode } from "react";
import { Toaster } from "sonner";
import { Header } from "./Header";
import { SelectionDrawer } from "@/components/selection/SelectionDrawer";
import { useApplyTheme, useThemeStore } from "@/hooks/useTheme";

export function AppShell({ children }: { children: ReactNode }) {
  const [listOpen, setListOpen] = useState(false);
  const theme = useThemeStore((s) => s.theme);
  useApplyTheme();

  return (
    <div className="flex min-h-dvh flex-col">
      <Header onOpenList={() => setListOpen(true)} />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">
        {children}
      </main>
      <footer className="border-line text-subtle border-t py-6 text-center text-sm">
        Built for the Wobb assignment · sample data is static &amp; local
      </footer>
      <SelectionDrawer open={listOpen} onClose={() => setListOpen(false)} />
      <Toaster
        theme={theme}
        position="bottom-center"
        richColors
        toastOptions={{ duration: 2000 }}
      />
    </div>
  );
}
