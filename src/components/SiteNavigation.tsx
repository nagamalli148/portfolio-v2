"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties, FocusEvent, KeyboardEvent } from "react";

type NavigationItem = {
  label: string;
  href: string;
};

type NavigationGroup = {
  title: string;
  description: string;
  links: NavigationItem[];
};

type SiteNavigationProps = {
  items: NavigationItem[];
};

export function SiteNavigation({ items }: SiteNavigationProps) {
  const [activeHref, setActiveHref] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const groups: NavigationGroup[] = [
    {
      title: "Start with the work",
      description: "Case studies, design approach, and a project I built.",
      links: items
        .filter((item) =>
          ["#work", "#about", "#ai-project"].includes(item.href),
        )
        .map((item) => ({
          ...item,
          label:
            item.href === "#work"
              ? "Selected projects"
              : item.href === "#about"
                ? "How I approach design"
                : "Learning project",
        })),
    },
    {
      title: "What shapes my work",
      description: "My engineering experience, community work, and toolkit.",
      links: items.filter((item) =>
        ["#engineering", "#leadership", "#experience", "#skills"].includes(
          item.href,
        ),
      ).map((item) => ({
        ...item,
        label:
          item.href === "#engineering"
            ? "How I build"
            : item.href === "#leadership"
              ? "Community work"
              : item.href === "#experience"
                ? "My experience"
                : "Tools and strengths",
      })),
    },
    {
      title: "Let’s make something useful",
      description: "Have a role, product, or idea in mind? Let’s talk.",
      links: items
        .filter((item) => item.href === "#contact")
        .map((item) => ({ ...item, label: "Get in touch" })),
    },
  ].filter((group) => group.links.length > 0);

  useEffect(() => {
    let frame = 0;

    function updateActiveSection() {
      frame = 0;
      const threshold =
        document.querySelector("header")?.getBoundingClientRect().bottom ?? 0;
      let nextActiveHref: string | null = null;
      let nearestSectionTop = Number.NEGATIVE_INFINITY;

      const atPageEnd =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2;

      if (atPageEnd) {
        nextActiveHref = items.at(-1)?.href ?? null;
      } else {
        for (const item of items) {
          const section = document.getElementById(item.href.slice(1));
          const sectionTop = section?.getBoundingClientRect().top;

          if (
            sectionTop !== undefined &&
            sectionTop <= threshold + 40 &&
            sectionTop > nearestSectionTop
          ) {
            nextActiveHref = item.href;
            nearestSectionTop = sectionTop;
          }
        }
      }

      setActiveHref((current) =>
        current === nextActiveHref ? current : nextActiveHref,
      );
    }

    function scheduleUpdate() {
      if (!frame) frame = window.requestAnimationFrame(updateActiveSection);
    }

    updateActiveSection();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    window.addEventListener("hashchange", scheduleUpdate);

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("hashchange", scheduleUpdate);
      window.cancelAnimationFrame(frame);
    };
  }, [items]);

  function handleBlur(event: FocusEvent<HTMLElement>) {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setIsOpen(false);
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key === "Escape") {
      setIsOpen(false);
      toggleRef.current?.focus();
    }
  }

  useEffect(() => {
    if (!isOpen) return;

    function closeOnOutsidePointer(event: globalThis.PointerEvent) {
      if (!navRef.current?.contains(event.target as Node)) setIsOpen(false);
    }

    document.addEventListener("pointerdown", closeOnOutsidePointer);
    return () => document.removeEventListener("pointerdown", closeOnOutsidePointer);
  }, [isOpen]);

  return (
    <nav
      ref={navRef}
      aria-label="Primary navigation"
      className="card-nav order-3 w-full lg:order-none lg:w-auto"
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
    >
      <button
        ref={toggleRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls="primary-navigation-cards"
        className="card-nav__toggle"
        onClick={() => setIsOpen((open) => !open)}
      >
        Explore
        <span
          aria-hidden="true"
          className={`card-nav__chevron${isOpen ? " card-nav__chevron--open" : ""}`}
        />
      </button>

      <div
        id="primary-navigation-cards"
        className={`card-nav__panel${isOpen ? " card-nav__panel--open" : ""}`}
        aria-hidden={!isOpen}
        inert={!isOpen}
      >
        <div className="card-nav__grid">
          {groups.map((group, index) => (
            <section
              key={group.title}
              aria-labelledby={`card-nav-title-${index}`}
              className="card-nav__card"
              style={{ "--card-nav-index": index } as CSSProperties}
            >
              <p id={`card-nav-title-${index}`} className="card-nav__title">
                {group.title}
              </p>
              <p className="card-nav__description">{group.description}</p>
              <ul className="card-nav__links">
                {group.links.map((item) => {
                  const isActive = activeHref === item.href;

                  return (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        aria-current={isActive ? "location" : undefined}
                        onClick={() => setIsOpen(false)}
                        className="card-nav__link"
                      >
                        {item.label}
                        <span aria-hidden="true">↗</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </nav>
  );
}
