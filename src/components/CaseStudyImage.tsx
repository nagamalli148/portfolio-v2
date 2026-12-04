"use client";

import Image from "next/image";
import { useRef, type MouseEvent } from "react";

type CaseStudyImageProps = {
  src: string;
  alt: string;
  caption: string;
  presentation: "phone" | "wide";
  className: string;
};

export function CaseStudyImage({
  src,
  alt,
  caption,
  presentation,
  className,
}: CaseStudyImageProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  function closeDialog() {
    const dialog = dialogRef.current;

    if (dialog?.open) {
      dialog.close();
    }

    triggerRef.current?.focus();
  }

  function closeOnBackdrop(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === event.currentTarget) {
      closeDialog();
    }
  }

  return (
    <figure className={className}>
      <button
        ref={triggerRef}
        type="button"
        className={`case-study-image-trigger group relative block w-full overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-600 dark:focus-visible:outline-emerald-400 ${
          presentation === "phone"
            ? "case-study-image-trigger--phone aspect-[9/20] rounded-[2rem] border-[5px] border-zinc-900 bg-white shadow-[0_24px_50px_-24px_rgba(0,0,0,0.65)] dark:border-zinc-700"
            : "aspect-[16/10] border border-zinc-200 bg-zinc-100 p-3 dark:border-zinc-800 dark:bg-zinc-900 sm:p-5"
        }`}
        aria-label={`View larger image: ${caption}`}
        onClick={() => dialogRef.current?.showModal()}
      >
        <span className="case-study-image-tilt">
          <Image
            src={src}
            alt={alt}
            fill
            loading="lazy"
            sizes={
              presentation === "phone"
                ? "(min-width: 640px) 260px, 80vw"
                : "(min-width: 1024px) 50vw, 100vw"
            }
            className={`object-contain ${
              presentation === "wide" ? "p-3 sm:p-5" : ""
            } transition-transform duration-300 group-hover:scale-[1.015] motion-reduce:transform-none motion-reduce:transition-none`}
          />
        </span>
        <span className="case-study-image-hint" aria-hidden="true">
          View larger <span>↗</span>
        </span>
      </button>
      <figcaption
        className={
          presentation === "phone"
            ? "mt-4 text-center text-sm font-medium text-zinc-700 dark:text-zinc-300"
            : "p-4 text-sm text-zinc-600 dark:text-zinc-300"
        }
      >
        {caption}
      </figcaption>

      <dialog
        ref={dialogRef}
        aria-label={caption}
        className="case-study-lightbox"
        onClick={closeOnBackdrop}
        onCancel={(event) => {
          event.preventDefault();
          closeDialog();
        }}
        onClose={() => triggerRef.current?.focus()}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            closeDialog();
          }
        }}
      >
        <div className="case-study-lightbox__panel">
          <button
            type="button"
            className="case-study-lightbox__close"
            aria-label="Close image viewer"
            onClick={closeDialog}
          >
            <span aria-hidden="true">×</span>
          </button>
          <div className="case-study-lightbox__image">
            <Image
              src={src}
              alt={alt}
              fill
              loading="lazy"
              sizes="(min-width: 1024px) 90vw, 100vw"
              className="object-contain"
            />
          </div>
          <p className="case-study-lightbox__caption">{caption}</p>
        </div>
      </dialog>
    </figure>
  );
}
