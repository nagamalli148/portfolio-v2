import { portfolioContent } from "@/src/content";
import { SiteNavigation } from "@/src/components/SiteNavigation";
import { ResumeDownloadLink } from "@/src/components/ResumeDownloadLink";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200/80 bg-white/85 px-4 py-3 backdrop-blur-xl dark:border-zinc-800/80 dark:bg-black/85 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
        <a
          href="#top"
          className="shrink-0 rounded-sm text-lg font-bold tracking-tight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-950 dark:focus-visible:outline-zinc-50 sm:text-xl"
          aria-label="Back to top"
        >
          {portfolioContent.profile.logoName}
        </a>

        <SiteNavigation items={portfolioContent.navigation} />

        {portfolioContent.links.resume ? (
          <ResumeDownloadLink
            href={portfolioContent.links.resume}
            className="shrink-0 rounded-full border border-zinc-300 px-3.5 py-2 text-sm font-medium transition-colors hover:border-zinc-950 hover:bg-zinc-950 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-950 dark:border-zinc-700 dark:hover:border-zinc-50 dark:hover:bg-zinc-50 dark:hover:text-zinc-950 dark:focus-visible:outline-zinc-50"
          >
            {portfolioContent.resumeLabel}
          </ResumeDownloadLink>
        ) : null}
      </div>
    </header>
  );
}
