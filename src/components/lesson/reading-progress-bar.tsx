"use client";

// Client Component because reading progress listens to window scroll events
// and updates a DOM transform ref without triggering React re-renders.
import { useEffect, useRef } from "react";

export function ReadingProgressBar() {
  const indicatorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;

    function updateProgress() {
      const el = indicatorRef.current;
      if (!el) return;

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio =
        docHeight > 0
          ? Math.min(1, Math.max(0, window.scrollY / docHeight))
          : 0;

      el.style.transform = `scaleX(${ratio})`;
    }

    function handleScroll() {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        updateProgress();
      });
    }

    updateProgress();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-14 right-0 left-0 z-30 h-0.5 bg-transparent"
    >
      <div
        ref={indicatorRef}
        className="bg-primary h-full w-full origin-left scale-x-0 transition-transform duration-75"
      />
    </div>
  );
}
