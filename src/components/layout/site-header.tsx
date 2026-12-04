// Server Component: renders the static top navigation shell while delegating
// interactive search and settings controls to small leaf Client Components.
import Link from "next/link";
import { CommandPalette } from "./command-palette";
import { SettingsMenu } from "./settings-menu";

export function SiteHeader() {
  return (
    <header className="bg-background/95 sticky top-0 z-40 border-b backdrop-blur-xs">
      <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="text-foreground shrink-0 text-base font-semibold tracking-tight whitespace-nowrap"
        >
          Course Hub
        </Link>

        <div className="flex shrink-0 items-center gap-2">
          <CommandPalette />
          <SettingsMenu />
        </div>
      </div>
    </header>
  );
}
