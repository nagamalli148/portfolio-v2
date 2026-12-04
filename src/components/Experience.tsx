import { portfolioContent } from "@/src/content";
import { SpotlightCard } from "@/src/components/SpotlightCard";

export function Experience() {
  const { journey, experience, education, skills } = portfolioContent;

  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">
          {journey.eyebrow}
        </p>
        <h2
          id="experience-title"
          className="mt-3 max-w-2xl text-balance text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl"
        >
          {journey.title}
        </h2>
        <p className="mt-5 max-w-3xl leading-7 text-zinc-600 dark:text-zinc-300">
          {journey.description}
        </p>

        <ol
          aria-label="Career journey from independent design through Cognizant and Monad Health"
          className="relative mt-12 grid list-none gap-5 p-0 before:absolute before:bottom-8 before:left-[0.375rem] before:top-2 before:w-px before:bg-zinc-300 dark:before:bg-zinc-700 sm:mt-16 lg:grid-cols-3 lg:before:bottom-auto lg:before:left-[16.666%] lg:before:right-[16.666%] lg:before:top-2 lg:before:h-px lg:before:w-auto"
        >
          {experience.map((item) => (
            <li
              key={`${item.title}-${item.timeframe}`}
              className="relative min-w-0 pl-8 lg:pl-0 lg:pt-8"
            >
              <span
                aria-hidden="true"
                className="absolute left-0 top-0 z-10 h-3 w-3 rounded-full border-2 border-emerald-600 bg-white ring-4 ring-white dark:border-emerald-400 dark:bg-zinc-950 dark:ring-zinc-950 lg:left-1/2 lg:-translate-x-1/2"
              />
              <SpotlightCard className="h-full rounded-[1.5rem] border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950 sm:p-7">
                <article className="flex h-full min-h-72 flex-col">
                  <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400">
                    {item.chapter}
                  </p>
                  <p className="mt-5 text-sm text-zinc-500 dark:text-zinc-400">
                    {item.timeframe}
                  </p>
                  <h3 className="mt-2 text-xl font-semibold tracking-tight sm:text-2xl">
                    {item.title}
                  </h3>
                  {item.role ? (
                    <p className="mt-2 text-sm font-medium text-zinc-700 dark:text-zinc-300">
                      {item.role}
                    </p>
                  ) : null}
                  <p className="mt-5 flex-1 leading-7 text-zinc-600 dark:text-zinc-300">
                    {item.description}
                  </p>
                </article>
              </SpotlightCard>
            </li>
          ))}
        </ol>

        {education.map((item) => (
          <div
            key={`${item.degree}-${item.institution}`}
            className="mt-12 grid gap-6 rounded-[1.5rem] border border-zinc-200 p-6 dark:border-zinc-800 sm:grid-cols-[1fr_auto] sm:items-center sm:p-8"
          >
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">
                {skills.educationLabel}
              </p>
              <h3 className="mt-3 text-xl font-semibold sm:text-2xl">
                {item.degree}
              </h3>
              <p className="mt-2 text-zinc-600 dark:text-zinc-300">
                {item.institution}, {item.timeframe}
              </p>
            </div>
            <div className="sm:text-right">
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                {item.scoreLabel}
              </p>
              <p className="mt-1 text-3xl font-semibold">{item.score}</p>
            </div>
          </div>
        ))}

        <div
          id="skills"
          aria-labelledby="skills-title"
          className="mt-16 border-t border-zinc-200 pt-12 dark:border-zinc-800 sm:mt-20 sm:pt-16"
        >
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">
            {skills.eyebrow}
          </p>
          <h2
            id="skills-title"
            className="mt-3 max-w-2xl text-balance text-3xl font-semibold leading-tight tracking-tight sm:text-4xl"
          >
            {skills.title}
          </h2>

          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[
              { title: skills.understandLabel, items: skills.understand },
              { title: skills.shapeLabel, items: skills.shape },
              { title: skills.buildLabel, items: skills.build },
              { title: skills.deliverLabel, items: skills.deliver },
              { title: skills.toolsLabel, items: skills.tools },
            ].map((group) => (
              <SpotlightCard
                key={group.title}
                className="rounded-[1.5rem] border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950"
              >
                <article>
                  <h3 className="text-lg font-semibold">{group.title}</h3>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-zinc-200 px-3 py-1.5 text-sm text-zinc-700 dark:border-zinc-800 dark:text-zinc-300"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
