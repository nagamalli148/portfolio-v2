import { portfolioContent } from "@/src/content";

export function Footer() {
  const { profile, contact } = portfolioContent;

  return (
    <footer className="border-t border-zinc-200 px-4 py-6 dark:border-zinc-800 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 text-sm text-zinc-500 dark:text-zinc-400 sm:flex-row sm:items-center sm:justify-between">
        <p>{contact.copyright}</p>
        <a
          href="#top"
          className="w-fit rounded-sm font-medium text-zinc-700 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-950 dark:text-zinc-300 dark:focus-visible:outline-zinc-50"
          aria-label={`Back to top, ${profile.fullName}`}
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
