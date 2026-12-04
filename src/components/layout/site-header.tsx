// Server Component: renders the static top navigation shell while delegating
// interactive search and settings controls to small leaf Client Components.
import Link from "next/link";
import { CommandPalette } from "./command-palette";
import { SettingsMenu } from "./settings-menu";

export function SiteHeader() {
  return (
    <header className="bg-background/95 sticky top-0 z-40 border-b backdrop-blur-xs">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6">
        <Link
          href="/"
          className="text-foreground shrink-0 text-base font-semibold tracking-tight whitespace-nowrap"
        >
          Course Hub
        </Link>

        <nav
          aria-label="Primary"
          className="text-muted-foreground hidden items-center gap-6 text-sm font-medium sm:flex"
        >
          <Link
            href="/"
            className="hover:text-foreground shrink-0 whitespace-nowrap transition-colors"
          >
            All courses
          </Link>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <CommandPalette />
          <SettingsMenu />
        </div>
      </div>
    </header>
  );
}
