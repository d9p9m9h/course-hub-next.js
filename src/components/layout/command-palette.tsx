"use client";

// Client Component because keyboard shortcuts (Cmd/Ctrl+K), lazy search index
// fetching, MiniSearch indexing, and dialog state run in the browser.
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import MiniSearch from "minisearch";
import { BookOpen, FileText, Hash, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";

interface SearchIndexDoc {
  id: string;
  type: "course" | "chapter" | "heading";
  title: string;
  courseTitle: string;
  courseSlug: string;
  chapterTitle?: string;
  chapterSlug?: string;
  url: string;
  tags: string;
}

export function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [docs, setDocs] = useState<SearchIndexDoc[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const fetchedRef = useRef(false);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((prev) => !prev);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (!open || fetchedRef.current) return;
    fetchedRef.current = true;
    setLoading(true);
    setLoadError(null);

    fetch("/search-index.json")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load search index");
        return res.json() as Promise<SearchIndexDoc[]>;
      })
      .then((data) => {
        setDocs(data);
        setLoading(false);
      })
      .catch((err: unknown) => {
        fetchedRef.current = false;
        setLoadError(
          err instanceof Error ? err.message : "Could not load search index"
        );
        setLoading(false);
      });
  }, [open]);

  const miniSearch = useMemo(() => {
    if (!docs) return null;
    const engine = new MiniSearch<SearchIndexDoc>({
      fields: ["title", "courseTitle", "chapterTitle", "tags"],
      storeFields: ["type", "title", "courseTitle", "chapterTitle", "url"],
      searchOptions: {
        prefix: true,
        fuzzy: 0.2,
        boost: { title: 2, courseTitle: 1.5 },
      },
    });
    engine.addAll(docs);
    return engine;
  }, [docs]);

  const results = useMemo(() => {
    if (!docs) return [];
    const trimmed = query.trim();
    if (!trimmed) {
      return docs.filter((doc) => doc.type !== "heading").slice(0, 12);
    }
    if (!miniSearch) return [];
    return miniSearch
      .search(trimmed)
      .slice(0, 15) as unknown as SearchIndexDoc[];
  }, [docs, miniSearch, query]);

  function handleSelect(url: string) {
    setOpen(false);
    setQuery("");
    router.push(url);
  }

  return (
    <>
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={() => setOpen(true)}
        className="text-muted-foreground hover:text-foreground h-9 gap-2 px-3"
        aria-label="Open command search"
      >
        <Search className="size-3.5" />
        <span className="hidden text-xs sm:inline">Search</span>
        <kbd className="bg-muted text-muted-foreground hidden rounded border px-1.5 py-0.5 font-mono text-[10px] sm:inline">
          ⌘K
        </kbd>
      </Button>

      <CommandDialog open={open} onOpenChange={setOpen}>
        <Command shouldFilter={false}>
          <CommandInput
            placeholder="Search courses, chapters, or headings..."
            value={query}
            onValueChange={setQuery}
          />
          <CommandList>
            {loading && (
              <div className="text-muted-foreground py-8 text-center text-sm">
                Loading search index...
              </div>
            )}
            {loadError && (
              <div className="text-destructive py-8 text-center text-sm">
                {loadError}
              </div>
            )}
            {!loading && !loadError && results.length === 0 && (
              <CommandEmpty>No matching courses or lessons found.</CommandEmpty>
            )}
            {!loading && !loadError && results.length > 0 && (
              <CommandGroup
                heading={query.trim() ? "Results" : "Courses & Chapters"}
              >
                {results.map((item) => (
                  <CommandItem
                    key={item.id}
                    value={item.id}
                    onSelect={() => handleSelect(item.url)}
                    className="justify-between gap-3"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      {item.type === "course" && (
                        <BookOpen className="text-primary size-4 shrink-0" />
                      )}
                      {item.type === "chapter" && (
                        <FileText className="text-muted-foreground size-4 shrink-0" />
                      )}
                      {item.type === "heading" && (
                        <Hash className="text-muted-foreground size-4 shrink-0" />
                      )}
                      <div className="min-w-0">
                        <div className="truncate font-medium">{item.title}</div>
                        <div className="text-muted-foreground truncate text-xs">
                          {item.type === "course"
                            ? "Course"
                            : item.type === "chapter"
                              ? item.courseTitle
                              : `${item.courseTitle} · ${item.chapterTitle ?? ""}`}
                        </div>
                      </div>
                    </div>
                  </CommandItem>
                ))}
              </CommandGroup>
            )}
          </CommandList>
        </Command>
      </CommandDialog>
    </>
  );
}
