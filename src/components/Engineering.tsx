import { SpotlightCard } from "@/src/components/SpotlightCard";
import { portfolioContent } from "@/src/content";

export function Engineering() {
  const { engineering } = portfolioContent;

  return (
    <section
      id="engineering"
      aria-labelledby="engineering-title"
      className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-3xl">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">
            {engineering.eyebrow}
          </p>
          <h2
            id="engineering-title"
            className="mt-3 text-balance text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl"
          >
            {engineering.title}
          </h2>
          <p className="mt-6 max-w-2xl leading-7 text-zinc-600 dark:text-zinc-300">
            {engineering.description}
          </p>
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {engineering.capabilities.map((capability) => (
            <SpotlightCard
              key={capability.title}
              className="h-full rounded-[1.5rem] border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950 sm:p-7"
            >
              <article className="flex h-full flex-col">
                <h3 className="text-xl font-semibold tracking-tight">
                  {capability.title}
                </h3>
                <p className="mt-3 flex-1 leading-7 text-zinc-600 dark:text-zinc-300">
                  {capability.description}
                </p>
                <ul
                  className="mt-6 flex flex-wrap gap-2"
                  aria-label={`${capability.title} technologies`}
                >
                  {capability.tools.map((tool) => (
                    <li
                      key={tool}
                      className="rounded-full border border-zinc-200 px-3 py-1.5 text-xs text-zinc-700 dark:border-zinc-800 dark:text-zinc-300"
                    >
                      {tool}
                    </li>
                  ))}
                </ul>
              </article>
            </SpotlightCard>
          ))}
        </div>

        <div className="mt-5">
          <article className="rounded-[1.5rem] border border-emerald-200 bg-emerald-50/70 p-6 dark:border-emerald-900/70 dark:bg-emerald-950/30 sm:p-8">
            <p className="text-sm font-medium uppercase tracking-[0.16em] text-emerald-800 dark:text-emerald-300">
              Product thinking
            </p>
            <h3 className="mt-3 max-w-3xl text-xl font-semibold tracking-tight sm:text-2xl">
              {engineering.orientation.title}
            </h3>
            <p className="mt-4 max-w-3xl leading-7 text-zinc-700 dark:text-zinc-300">
              {engineering.orientation.description}
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
