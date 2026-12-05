import { TextType } from "@/src/components/TextType";
import { ProfileCard } from "@/src/components/ProfileCard";
import { portfolioContent } from "@/src/content";
import { ResumeDownloadLink } from "@/src/components/ResumeDownloadLink";

export function Hero() {
  const { profile, heroActions, heroTags } = portfolioContent;

  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="hero-glow hero-glow--left absolute -left-28 top-20 -z-10 h-72 w-72 rounded-full bg-emerald-300/20 blur-3xl dark:bg-emerald-500/10"
      />
      <div
        aria-hidden="true"
        className="hero-glow hero-glow--right absolute -right-32 bottom-0 -z-10 h-80 w-80 rounded-full bg-violet-300/20 blur-3xl dark:bg-violet-500/10"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:gap-16">
        <div className="mx-auto w-full md:order-2">
          <ProfileCard
            image={profile.portrait}
            imageAlt={profile.portraitAlt}
            name={profile.name}
            role={profile.role}
            note={profile.portraitNote}
          />
        </div>

        <div className="md:order-1">
          {/* <p className="text-lg font-semibold tracking-tight text-zinc-800 dark:text-zinc-200">
            {profile.name}
          </p>
          <p className="mt-2 flex items-center gap-2 text-sm font-medium uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">
            <span className="h-px w-8 bg-emerald-500" aria-hidden="true" />
            {profile.role}
          </p> */}
          <h1
            id="hero-title"
            aria-label={profile.tagline}
            className="mt-5 min-h-[3.1em] max-w-2xl text-balance text-4xl font-semibold leading-[1.02] tracking-tight sm:text-5xl lg:min-h-[2.1em] lg:text-6xl"
          >
            <TextType text={profile.tagline} />
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-zinc-600 dark:text-zinc-300 sm:text-lg">
            {profile.intro}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            {heroActions.map((action, index) => {
              const className =
                index === 0
                  ? "inline-flex min-h-11 items-center justify-center rounded-full bg-zinc-950 px-5 py-3 text-sm font-medium text-white hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-950 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200 dark:focus-visible:outline-zinc-50"
                  : "inline-flex min-h-11 items-center justify-center rounded-full border border-zinc-300 px-5 py-3 text-sm font-medium hover:border-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-950 dark:border-zinc-700 dark:hover:border-zinc-50 dark:focus-visible:outline-zinc-50";

              return index === 1 ? (
                <ResumeDownloadLink
                  key={action.label}
                  href={action.href}
                  className={className}
                >
                  {action.label}
                </ResumeDownloadLink>
              ) : (
                <a key={action.label} href={action.href} className={className}>
                  {action.label}
                </a>
              );
            })}
          </div>

        </div>
      </div>

      <div className="relative left-1/2 mt-14 w-screen -translate-x-1/2 border-y border-zinc-200/80 bg-zinc-50/80 py-4 dark:border-zinc-800/80 dark:bg-zinc-950/70 sm:mt-20">
        <ul className="sr-only" aria-label="Skills">
          {heroTags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <div className="skills-marquee" aria-hidden="true">
          <div className="skills-marquee__track">
            {[0, 1, 2].map((copy) => (
              <ul
                key={copy}
                className="flex shrink-0 items-center gap-3 px-3"
              >
                {heroTags.map((tag) => (
                  <li
                    key={`${copy}-${tag}`}
                    className="inline-flex items-center whitespace-nowrap rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm text-zinc-700 shadow-sm shadow-zinc-950/[0.03] dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
