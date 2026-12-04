import { SpotlightCard } from "@/src/components/SpotlightCard";
import { DepthCarousel } from "@/src/components/DepthCarousel";
import { CountUpMetric } from "@/src/components/CountUpMetric";
import { portfolioContent } from "@/src/content";

const processImages = [
  {
    src: "/images/portfolio/paper_sketch.webp",
    alt: "Hand-drawn interface sketches on paper",
  },
  {
    src: "/images/portfolio/imagelaptop.webp",
    alt: "Design work being created on a laptop",
  },
  {
    src: "/images/portfolio/replica.jpg",
    alt: "A creative moment shared with collaborators",
  },
];

export function About() {
  const { about, facts } = portfolioContent;

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] lg:items-center lg:gap-16">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">
              {about.eyebrow}
            </p>
            <h2
              id="about-title"
              className="mt-3 max-w-xl text-balance text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl"
            >
              {about.title}
            </h2>
            <p className="mt-6 max-w-xl leading-7 text-zinc-600 dark:text-zinc-300">
              {about.description}
            </p>
            <p className="mt-6 border-l border-emerald-500 pl-4 text-lg font-medium text-zinc-900 dark:text-zinc-100">
              {about.aside}
            </p>
          </div>

          <DepthCarousel
            items={processImages.map((image, index) => ({
              ...image,
              caption: about.captions[index],
            }))}
          />
        </div>

        <dl className="mt-14 grid gap-px overflow-hidden rounded-[1.5rem] border border-zinc-200 bg-zinc-200 dark:border-zinc-800 dark:bg-zinc-800 sm:grid-cols-3">
          {facts.map((fact) => (
            <SpotlightCard
              key={fact.value}
              className="bg-white px-6 py-7 dark:bg-zinc-950 sm:px-8 sm:py-8"
            >
              <dt className="text-sm leading-6 text-zinc-600 dark:text-zinc-300">
                {fact.label}
              </dt>
              <dd className="mt-3 text-4xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                <CountUpMetric
                  value={fact.value}
                  label={fact.label}
                  className="text-4xl tracking-tight"
                />
              </dd>
            </SpotlightCard>
          ))}
        </dl>
      </div>
    </section>
  );
}
