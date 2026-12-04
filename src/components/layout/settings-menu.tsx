"use client";

// Client Component because theme switching, file download, and file upload require browser APIs.
import { useRef } from "react";
import { useTheme } from "next-themes";
import { Download, Laptop, Moon, Settings, Sun, Upload } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useLearningStore } from "@/lib/storage";

export function SettingsMenu() {
  const { theme, setTheme } = useTheme();
  const { exportAll, importAll } = useLearningStore();
  const fileInputRef = useRef<HTMLInputElement>(null);

  function handleExport() {
    const data = exportAll();
    const json = JSON.stringify(data, null, 2);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const dateStamp = new Date().toISOString().slice(0, 10);

    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `course-hub-progress-${dateStamp}.json`;
    anchor.click();
    URL.revokeObjectURL(url);
    toast.success("Progress exported as JSON");
  }

  async function handleImportChange(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    try {
      const text = await file.text();
      const parsed: unknown = JSON.parse(text);
      importAll(parsed);
      toast.success("Progress backup restored");
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Could not read backup file.";
      toast.error(message);
    }
  }

  return (
    <>
      <input
        ref={fileInputRef}
        type="file"
        accept="application/json,.json"
        onChange={handleImportChange}
        className="sr-only"
        aria-label="Import progress JSON file"
      />
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="size-9"
            aria-label="Open settings menu"
          >
            <Settings className="size-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56">
          <DropdownMenuLabel>Theme</DropdownMenuLabel>
          <DropdownMenuRadioGroup
            value={theme ?? "system"}
            onValueChange={setTheme}
          >
            <DropdownMenuRadioItem value="light">
              <Sun className="mr-2 size-3.5" />
              <span>Light</span>
            </DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="dark">
              <Moon className="mr-2 size-3.5" />
              <span>Dark</span>
            </DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="system">
              <Laptop className="mr-2 size-3.5" />
              <span>System</span>
            </DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>

          <DropdownMenuSeparator />
          <DropdownMenuLabel>Backup</DropdownMenuLabel>
          <DropdownMenuItem onSelect={handleExport}>
            <Download className="size-3.5" />
            <span>Export progress</span>
          </DropdownMenuItem>
          <DropdownMenuItem onSelect={() => fileInputRef.current?.click()}>
            <Upload className="size-3.5" />
            <span>Import progress</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
}
