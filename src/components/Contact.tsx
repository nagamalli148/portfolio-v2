import { portfolioContent } from "@/src/content";
import { CopyEmailButton } from "@/src/components/CopyEmailButton";
import { ResumeDownloadLink } from "@/src/components/ResumeDownloadLink";

export function Contact() {
  const { contact, links } = portfolioContent;

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid overflow-hidden rounded-[2rem] border border-zinc-200 bg-zinc-950 text-white dark:border-zinc-800 lg:grid-cols-[1fr_0.9fr]">
          <div className="p-6 sm:p-10 lg:p-14">
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-zinc-400">
              {contact.eyebrow}
            </p>
            <h2
              id="contact-title"
              className="mt-4 max-w-xl text-balance text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl"
            >
              {contact.title}
            </h2>
            <p className="mt-6 max-w-md leading-7 text-zinc-300">
              {contact.subtitle}
            </p>
          </div>

          <div className="border-t border-zinc-800 p-6 sm:p-10 lg:border-l lg:border-t-0 lg:p-14">
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-zinc-400">
              {contact.question}
            </p>

            <div className="mt-6">
              <div className="flex items-center gap-3 border-b border-zinc-800 py-5">
                <a
                  href={`mailto:${links.email}`}
                  className="group flex min-h-20 min-w-0 flex-1 items-center justify-between gap-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  <span>
                    <strong className="block text-lg">{contact.productTitle}</strong>
                    <span className="mt-1 block text-sm text-zinc-400">
                      {contact.productDescription}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-xl text-zinc-400 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-emerald-400 motion-reduce:transition-none"
                  >
                    ↗
                  </span>
                </a>
                <CopyEmailButton email={links.email} />
              </div>

              <a
                href={links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-20 items-center justify-between gap-4 border-b border-zinc-800 py-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <span>
                  <strong className="block text-lg">{contact.collaborationTitle}</strong>
                  <span className="mt-1 block text-sm text-zinc-400">
                    {contact.collaborationDescription}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="text-xl text-zinc-400 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-emerald-400 motion-reduce:transition-none"
                >
                  ↗
                </span>
              </a>
            </div>

            {links.resume ? (
              <ResumeDownloadLink
                href={links.resume}
                className="mt-7 inline-flex min-h-11 items-center justify-center rounded-full bg-white px-5 py-3 text-sm font-medium text-zinc-950 transition-colors hover:bg-emerald-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                {contact.resumeLabel}
              </ResumeDownloadLink>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
