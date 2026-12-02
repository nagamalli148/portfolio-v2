import { portfolioContent } from "@/src/content";
import { SpotlightCard } from "@/src/components/SpotlightCard";

export function Community() {
  const { communitySection, community, links } = portfolioContent;

  return (
    <section
      id="leadership"
      aria-labelledby="community-title"
      className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">
              {communitySection.eyebrow}
            </p>
            <h2
              id="community-title"
              className="mt-3 max-w-md text-balance text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl"
            >
              {communitySection.title}
            </h2>
            <p className="mt-6 max-w-md leading-7 text-zinc-600 dark:text-zinc-300">
              {communitySection.description}
            </p>
            {links.portfolio ? (
              <a
                href={links.portfolio}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex min-h-11 w-fit items-center rounded-full border border-zinc-300 px-5 py-3 text-sm font-medium transition-colors hover:border-zinc-950 hover:bg-zinc-950 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-950 dark:border-zinc-700 dark:hover:border-zinc-50 dark:hover:bg-zinc-50 dark:hover:text-zinc-950 dark:focus-visible:outline-zinc-50"
              >
                {communitySection.linkLabel}
                <span aria-hidden="true" className="ml-2">
                  ↗
                </span>
              </a>
            ) : null}
          </div>

          <div className="divide-y divide-zinc-200 border-y border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
            {community.map((item, index) => (
              <SpotlightCard
                key={`${item.name}-${item.timeframe}`}
                className="group -mx-3 rounded-2xl px-3 transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-900/50 sm:-mx-4 sm:px-4"
              >
                <article className="grid gap-4 py-7 sm:grid-cols-[7rem_1fr] sm:gap-8 sm:py-9">
                  <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                    {item.timeframe}
                  </p>
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                        {item.name}
                      </h3>
                      <span
                        aria-hidden="true"
                        className="mt-1 text-sm text-zinc-400 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-emerald-600 motion-reduce:transition-none dark:text-zinc-600 dark:group-hover:text-emerald-400"
                      >
                        0{index + 1}
                      </span>
                    </div>
                    {item.role ? (
                      <p className="mt-2 text-sm font-medium text-emerald-700 dark:text-emerald-400">
                        {item.role}
                      </p>
                    ) : null}
                    <p className="mt-3 max-w-xl leading-7 text-zinc-600 dark:text-zinc-300">
                      {item.description}
                    </p>
                  </div>
                </article>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
