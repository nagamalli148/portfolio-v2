import { FolderPreview } from "@/src/components/FolderPreview";
import { SpotlightCard } from "@/src/components/SpotlightCard";
import { portfolioContent } from "@/src/content";

export function Work() {
  const { work, projects } = portfolioContent;

  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="relative px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-16 -z-10 mx-auto h-64 max-w-6xl rounded-full bg-violet-100/50 blur-3xl dark:bg-violet-950/20"
      />
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">
          {work.eyebrow}
        </p>
        <h2
          id="work-title"
          className="mt-3 max-w-2xl text-balance text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl"
        >
          {work.title}
        </h2>

        <div className="mt-12 space-y-10 sm:mt-16 sm:space-y-14">
          {projects.map((project, index) => {
            return (
              <SpotlightCard
                key={project.name}
                className="group overflow-hidden rounded-[2rem] border border-zinc-200/80 bg-white shadow-[0_20px_70px_-48px_rgba(24,24,27,0.5)] transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-1 hover:border-zinc-300 hover:shadow-[0_28px_80px_-44px_rgba(24,24,27,0.55)] motion-reduce:transform-none motion-reduce:transition-none dark:border-zinc-800 dark:bg-zinc-950 dark:shadow-none dark:hover:border-zinc-700"
              >
                <article className="grid md:grid-cols-2">
                  <div
                    className={`relative min-h-72 md:min-h-[430px] ${
                      index % 2 === 1 ? "md:order-2" : ""
                    }`}
                  >
                    {project.links.caseStudy ? (
                      <FolderPreview
                        category={project.category}
                        href={project.links.caseStudy}
                        images={project.images}
                        name={project.name}
                      />
                    ) : null}
                  </div>

                  <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-12">
                    <div className="space-y-1 text-sm">
                      <p className="font-medium text-zinc-500 dark:text-zinc-400">
                        {project.category}
                      </p>
                      <p className="text-zinc-600 dark:text-zinc-300">
                        {project.role}
                      </p>
                    </div>
                    {project.timeframe ? (
                      <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
                        {project.timeframe}
                      </p>
                    ) : null}
                    <h3 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                      {project.name}
                    </h3>
                    <p className="mt-5 leading-7 text-zinc-600 dark:text-zinc-300">
                      {project.description}
                    </p>

                    {project.technologies.length > 0 ? (
                      <ul
                        className="mt-5 flex flex-wrap gap-2"
                        aria-label={`${project.name} skills`}
                      >
                        {project.technologies.map((technology) => (
                          <li
                            key={technology}
                            className="rounded-full border border-zinc-200 px-3 py-1.5 text-sm text-zinc-700 dark:border-zinc-800 dark:text-zinc-300"
                          >
                            {technology}
                          </li>
                        ))}
                      </ul>
                    ) : null}

                    {project.bullets.length > 0 ? (
                      <ul className="mt-5 space-y-2 border-l border-emerald-500/60 pl-4 text-zinc-600 dark:text-zinc-300">
                        {project.bullets.map((bullet) => (
                          <li key={bullet}>
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    ) : null}

                    {project.links.caseStudy ? (
                      <a
                        href={project.links.caseStudy}
                        className="mt-7 inline-flex min-h-11 w-fit items-center justify-center rounded-full border border-zinc-300 px-5 py-3 text-sm font-medium transition-colors hover:border-zinc-950 hover:bg-zinc-950 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-950 dark:border-zinc-700 dark:hover:border-zinc-50 dark:hover:bg-zinc-50 dark:hover:text-zinc-950 dark:focus-visible:outline-zinc-50"
                      >
                        {work.caseStudyLabel}
                        <span aria-hidden="true" className="ml-2">
                          ↗
                        </span>
                      </a>
                    ) : null}
                  </div>
                </article>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
