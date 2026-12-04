import { portfolioContent } from "@/src/content";

export function LearningProject() {
  const { learningProject } = portfolioContent;
  const { project } = learningProject;

  return (
    <section
      id="ai-project"
      aria-labelledby="ai-project-title"
      className="border-y border-zinc-200/80 bg-zinc-50/70 px-4 py-16 dark:border-zinc-800/80 dark:bg-zinc-950/60 sm:px-6 sm:py-20 lg:px-8 lg:py-28"
    >
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(18rem,0.9fr)] lg:items-center lg:gap-16">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-400">
            {learningProject.eyebrow}
          </p>
          <h2
            id="ai-project-title"
            className="mt-3 max-w-2xl text-balance text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl"
          >
            {project.title}
          </h2>
          <p className="mt-6 max-w-2xl leading-7 text-zinc-600 dark:text-zinc-300">
            {project.description}
          </p>
        </div>

        <aside className="rounded-[1.5rem] border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900/70 sm:p-8">
          <div>
            <h3 className="text-sm font-medium uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400">
              Built with
            </h3>
            <ul
              className="mt-4 flex flex-wrap gap-2"
              aria-label="Project technologies"
            >
              {project.tools.map((tool) => (
                <li
                  key={tool}
                  className="rounded-full border border-zinc-200 px-3 py-1.5 text-sm text-zinc-700 dark:border-zinc-700 dark:text-zinc-300"
                >
                  {tool}
                </li>
              ))}
            </ul>
          </div>

        </aside>
      </div>
    </section>
  );
}
