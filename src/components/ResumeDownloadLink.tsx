"use client";

import type { ReactNode } from "react";

type ResumeDownloadLinkProps = {
  href: string;
  className: string;
  children: ReactNode;
};

export function ResumeDownloadLink({
  href,
  className,
  children,
}: ResumeDownloadLinkProps) {
  return (
    <a
      href={href}
      download="nagamalli_resume.pdf"
      className={className}
      onClick={(event) => {
        if (!window.confirm("Would you like to download my resume?")) {
          event.preventDefault();
        }
      }}
    >
      {children}
    </a>
  );
}
