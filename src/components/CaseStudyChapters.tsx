"use client";

import { useEffect, useState } from "react";

type Chapter = {
  id: string;
  label: string;
};

type CaseStudyChaptersProps = {
  chapters: Chapter[];
};

export function CaseStudyChapters({ chapters }: CaseStudyChaptersProps) {
  const [activeChapter, setActiveChapter] = useState(chapters[0]?.id ?? "");

  useEffect(() => {
    if (!("IntersectionObserver" in window)) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleChapters = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (first, second) =>
              first.boundingClientRect.top - second.boundingClientRect.top,
          );
        const nextChapter = visibleChapters[0]?.target.id;

        if (nextChapter) {
          setActiveChapter(nextChapter);
        }
      },
      {
        rootMargin: "-18% 0px -68% 0px",
        threshold: 0,
      },
    );

    for (const chapter of chapters) {
      const section = document.getElementById(chapter.id);

      if (section) {
        observer.observe(section);
      }
    }

    return () => observer.disconnect();
  }, [chapters]);

  if (chapters.length === 0) {
    return null;
  }

  return (
    <nav
      aria-label="Case study chapters"
      className="case-chapters sticky top-0 z-40 border-y border-zinc-200/80 bg-white/90 backdrop-blur-xl dark:border-zinc-800/80 dark:bg-black/90"
    >
      <ol className="mx-auto flex max-w-6xl gap-2 overflow-x-auto px-4 py-2.5 sm:px-6 lg:px-8">
        {chapters.map((chapter, index) => {
          const isActive = chapter.id === activeChapter;

          return (
            <li key={chapter.id} className="shrink-0">
              <a
                href={`#${chapter.id}`}
                aria-current={isActive ? "location" : undefined}
                className={`case-chapter-link inline-flex min-h-10 items-center gap-2 rounded-full border px-3.5 py-2 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 dark:focus-visible:outline-emerald-400 ${
                  isActive
                    ? "border-emerald-300 bg-emerald-50 text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-100"
                    : "border-transparent text-zinc-600 hover:border-zinc-200 hover:bg-zinc-50 dark:text-zinc-400 dark:hover:border-zinc-800 dark:hover:bg-zinc-900"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`text-xs tabular-nums ${
                    isActive
                      ? "text-emerald-700 dark:text-emerald-300"
                      : "text-zinc-400 dark:text-zinc-500"
                  }`}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                {chapter.label}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
