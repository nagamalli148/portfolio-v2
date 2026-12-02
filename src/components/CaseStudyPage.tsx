import Image from "next/image";
import Link from "next/link";
import { SpotlightCard } from "@/src/components/SpotlightCard";
import { ScrollReveal } from "@/src/components/ScrollReveal";
import { SplitText } from "@/src/components/SplitText";
import { ReadingProgress } from "@/src/components/ReadingProgress";
import { CaseStudyChapters } from "@/src/components/CaseStudyChapters";
import { CountUpMetric } from "@/src/components/CountUpMetric";
import { CaseStudyImage } from "@/src/components/CaseStudyImage";
import type { CaseStudy } from "@/src/content";

type CaseStudyPageProps = {
  caseStudy: CaseStudy;
  previousHref?: string;
  previousLabel?: string;
  nextHref?: string;
  nextLabel?: string;
};

export function CaseStudyPage({
  caseStudy,
  previousHref,
  previousLabel,
  nextHref,
  nextLabel,
}: CaseStudyPageProps) {
  return (
    <>
      <ReadingProgress />
      <main>
      <header className="border-b border-zinc-200 px-4 py-4 dark:border-zinc-800 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <Link
            href="/#top"
            className="rounded-sm text-lg font-bold tracking-tight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-950 dark:focus-visible:outline-zinc-50"
          >
            Malli<span className="text-emerald-600">.</span>
          </Link>
          <Link
            href="/#work"
            className="rounded-sm text-sm text-zinc-600 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-950 dark:text-zinc-300 dark:focus-visible:outline-zinc-50"
          >
            ← Back to selected work
          </Link>
        </div>
      </header>

      <section
        aria-labelledby="case-study-title"
        className="px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">
              {caseStudy.category}
            </p>
            <h1
              id="case-study-title"
              aria-label={caseStudy.title}
              className="mt-4 text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl"
            >
              <SplitText text={caseStudy.title} />
            </h1>
            <p
              aria-label={caseStudy.statement}
              className="mt-5 max-w-xl text-xl font-medium sm:text-2xl"
            >
              <SplitText text={caseStudy.statement} />
            </p>
            <p className="mt-5 max-w-xl leading-7 text-zinc-600 dark:text-zinc-300">
              {caseStudy.intro}
            </p>
            {caseStudy.sections[0] ? (
              <a
                href="#research"
                className="mt-7 inline-flex min-h-11 items-center rounded-full bg-zinc-950 px-5 py-3 text-sm font-medium text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-950 dark:bg-zinc-50 dark:text-zinc-950 dark:focus-visible:outline-zinc-50"
              >
                Explore the case study ↓
              </a>
            ) : null}
          </div>

          <figure>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900">
              <Image
                src={caseStudy.heroImage}
                alt={caseStudy.heroImageAlt}
                fill
                sizes="(min-width: 1024px) 58vw, 92vw"
                className="object-contain"
                priority
              />
            </div>
            <figcaption className="mt-3 text-right text-sm text-zinc-500 dark:text-zinc-400">
              {caseStudy.heroCaption}
            </figcaption>
          </figure>
        </div>
      </section>

      <section
        aria-label="Project overview"
        className="border-y border-zinc-200 px-4 dark:border-zinc-800 sm:px-6 lg:px-8"
      >
        <dl className="mx-auto grid max-w-6xl gap-px bg-zinc-200 py-px dark:bg-zinc-800 sm:grid-cols-2 lg:grid-cols-4">
          {caseStudy.overview.map((item) => (
            <div
              key={item.label}
              className="min-h-32 bg-white p-5 dark:bg-black sm:p-6"
            >
              <dt className="text-xs font-medium uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400">
                {item.label}
              </dt>
              <dd className="mt-3 leading-6">{item.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <CaseStudyChapters
        chapters={caseStudy.sections.map((section, index) => ({
          id: index === 0 ? "research" : `case-section-${index}`,
          label: section.eyebrow.replace(/^\d+\s*·\s*/, ""),
        }))}
      />

      {caseStudy.sections.map((section, sectionIndex) => {
        const content = (
          <section
            id={sectionIndex === 0 ? "research" : `case-section-${sectionIndex}`}
            aria-labelledby={`case-section-heading-${sectionIndex}`}
            className={
              sectionIndex % 2 === 1
                ? "scroll-mt-16 border-y border-zinc-200 bg-zinc-50 px-4 py-16 dark:border-zinc-800 dark:bg-zinc-950 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
                : "scroll-mt-16 px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
            }
          >
          <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.32fr_0.68fr] lg:gap-16">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">
                {section.eyebrow}
              </p>
            </div>
            <div>
              <h2
                id={`case-section-heading-${sectionIndex}`}
                className="max-w-3xl text-balance text-3xl font-semibold leading-tight tracking-tight sm:text-4xl"
              >
                {section.title}
              </h2>
              <div className="mt-6 space-y-5">
                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="max-w-3xl leading-7 text-zinc-600 dark:text-zinc-300"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              {sectionIndex === 0 && caseStudy.insights ? (
                <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {caseStudy.insights.map((insight) => (
                    <SpotlightCard
                      key={insight.title}
                      className="rounded-[1.25rem] border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950"
                    >
                      <article className="p-5">
                        <h3 className="font-semibold">{insight.title}</h3>
                        <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-300">
                          {insight.description}
                        </p>
                      </article>
                    </SpotlightCard>
                  ))}
                </div>
              ) : null}

              {sectionIndex === 1 && caseStudy.decisions ? (
                <div className="mt-10 grid gap-3 sm:grid-cols-3">
                  {caseStudy.decisions.map((decision) => (
                    <SpotlightCard
                      key={decision.title}
                      className="rounded-[1.25rem] border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950"
                    >
                      <article className="p-5">
                        <h3 className="font-semibold">{decision.title}</h3>
                        <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-300">
                          {decision.description}
                        </p>
                      </article>
                    </SpotlightCard>
                  ))}
                </div>
              ) : null}

              {sectionIndex === 2 && caseStudy.palette ? (
                <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {caseStudy.palette.map((color) => (
                    <SpotlightCard
                      key={color.hex}
                      className="rounded-[1.25rem] border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950"
                    >
                      <span
                        aria-hidden="true"
                        className="block h-14 rounded-xl border border-black/10"
                        style={{ backgroundColor: color.hex }}
                      />
                      <p className="mt-3 font-medium">{color.name}</p>
                      <code className="mt-1 block text-sm text-zinc-500 dark:text-zinc-400">
                        {color.hex}
                      </code>
                    </SpotlightCard>
                  ))}
                </div>
              ) : null}

              {sectionIndex === 4 && caseStudy.nextSteps ? (
                <ul className="mt-8 space-y-3">
                  {caseStudy.nextSteps.map((step) => (
                    <li
                      key={step}
                      className="flex gap-3 leading-7 text-zinc-600 dark:text-zinc-300"
                    >
                      <span aria-hidden="true" className="text-emerald-600">
                        —
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </div>
          {sectionIndex === 3 &&
          (caseStudy.experienceSteps || caseStudy.testMetrics) ? (
            <div className="mx-auto mt-10 max-w-6xl">
              {caseStudy.experienceSteps ? (
                <ol className="case-flow">
                  {caseStudy.experienceSteps.map((step, index) => (
                    <li key={step.title} className="case-flow__step">
                      <span className="case-flow__number">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <article className="case-flow__card">
                        <h3 className="font-semibold">{step.title}</h3>
                        {step.description ? (
                          <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-300">
                            {step.description}
                          </p>
                        ) : null}
                      </article>
                    </li>
                  ))}
                </ol>
              ) : null}

              {caseStudy.testMetrics ? (
                <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
                  {caseStudy.testMetrics.map((metric) => (
                    <SpotlightCard
                      key={metric.label}
                      className="rounded-[1.25rem] border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950"
                    >
                      <article className="p-5">
                        <CountUpMetric
                          value={metric.value}
                          label={metric.label}
                        />
                        <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-300">
                          {metric.label}
                        </p>
                      </article>
                    </SpotlightCard>
                  ))}
                </div>
              ) : null}
            </div>
          ) : null}
          </section>
        );

        return sectionIndex === 0 ? (
          <div key={`${section.eyebrow}-${section.title}`}>{content}</div>
        ) : (
          <ScrollReveal key={`${section.eyebrow}-${section.title}`}>
            {content}
          </ScrollReveal>
        );
      })}

      {caseStudy.gallery ? (
        <ScrollReveal>
          <section
            aria-label="Case study gallery"
            className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
          >
          <div className="mx-auto max-w-6xl">
            {caseStudy.gallery.some(
              (image) => image.presentation === "phone",
            ) ? (
              <div
                className={`overflow-hidden rounded-[2rem] border border-zinc-200 px-4 py-8 dark:border-zinc-800 sm:px-8 sm:py-12 ${
                  caseStudy.galleryTone === "lilac"
                    ? "bg-[#f4f0fb] dark:bg-[#1b1723]"
                    : "bg-[#eff5ff] dark:bg-[#111a2b]"
                }`}
              >
                {caseStudy.galleryTitle ? (
                  <h2 className="mb-8 text-center text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100 sm:mb-10 sm:text-2xl">
                    {caseStudy.galleryTitle}
                  </h2>
                ) : null}
                <div className="grid grid-cols-1 justify-items-center gap-8 sm:grid-cols-2 sm:gap-10">
                  {caseStudy.gallery
                    .filter((image) => image.presentation === "phone")
                    .map((image) => (
                      <CaseStudyImage
                        key={image.src}
                        src={image.src}
                        alt={image.alt}
                        caption={image.caption}
                        presentation={image.presentation}
                        className="w-full max-w-[260px]"
                      />
                    ))}
                </div>
              </div>
            ) : null}

            {caseStudy.gallery.some(
              (image) => image.presentation === "wide",
            ) ? (
              <div className="mt-10 grid gap-5 lg:grid-cols-2">
                {caseStudy.gallery
                  .filter((image) => image.presentation === "wide")
                  .map((image) => (
                    <CaseStudyImage
                      key={image.src}
                      src={image.src}
                      alt={image.alt}
                      caption={image.caption}
                      presentation={image.presentation}
                      className="overflow-hidden rounded-[1.5rem] border border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950"
                    />
                  ))}
              </div>
            ) : null}
          </div>
          </section>
        </ScrollReveal>
      ) : null}

      {(caseStudy.figmaBoard ||
        caseStudy.designDocument ||
        caseStudy.uspDocument ||
        caseStudy.prototypeLinks) ? (
        <ScrollReveal>
          <section
            aria-label="Case study resources"
            className="border-y border-zinc-200 px-4 py-12 dark:border-zinc-800 sm:px-6 lg:px-8"
          >
          <div className="mx-auto flex max-w-6xl flex-wrap gap-3">
            {caseStudy.figmaBoard ? (
              <a
                href={caseStudy.figmaBoard}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center rounded-full border border-zinc-300 px-5 py-3 text-sm font-medium hover:border-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-950 dark:border-zinc-700 dark:hover:border-zinc-50 dark:focus-visible:outline-zinc-50"
              >
                Open FigJam board ↗
              </a>
            ) : null}
            {caseStudy.prototypeLinks?.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center rounded-full border border-zinc-300 px-5 py-3 text-sm font-medium hover:border-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-950 dark:border-zinc-700 dark:hover:border-zinc-50 dark:focus-visible:outline-zinc-50"
              >
                {link.label} ↗
              </a>
            ))}
            {caseStudy.designDocument ? (
              <a
                href={caseStudy.designDocument}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center rounded-full border border-zinc-300 px-5 py-3 text-sm font-medium hover:border-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-950 dark:border-zinc-700 dark:hover:border-zinc-50 dark:focus-visible:outline-zinc-50"
              >
                Open visual design PDF ↗
              </a>
            ) : null}
            {caseStudy.uspDocument ? (
              <a
                href={caseStudy.uspDocument}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center rounded-full border border-zinc-300 px-5 py-3 text-sm font-medium hover:border-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-950 dark:border-zinc-700 dark:hover:border-zinc-50 dark:focus-visible:outline-zinc-50"
              >
                Open USP and use-case PDF ↗
              </a>
            ) : null}
          </div>
          </section>
        </ScrollReveal>
      ) : null}

      <nav
        aria-label="Case study navigation"
        className="px-4 py-10 sm:px-6 lg:px-8"
      >
        <div className="mx-auto flex max-w-6xl justify-between gap-4">
          {previousHref ? (
            <Link
              href={previousHref}
              className="rounded-sm text-sm underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-950 dark:focus-visible:outline-zinc-50"
            >
              {previousLabel}
            </Link>
          ) : (
            <Link
              href="/#work"
              className="rounded-sm text-sm underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-950 dark:focus-visible:outline-zinc-50"
            >
              ← All selected work
            </Link>
          )}
          {nextHref ? (
            <Link
              href={nextHref}
              className="rounded-sm text-sm underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-950 dark:focus-visible:outline-zinc-50"
            >
              {nextLabel}
            </Link>
          ) : (
            <Link
              href="/#work"
              className="rounded-sm text-sm underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-950 dark:focus-visible:outline-zinc-50"
            >
              All selected work →
            </Link>
          )}
        </div>
      </nav>
      </main>
    </>
  );
}
