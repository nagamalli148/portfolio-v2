"use client";

import Image from "next/image";
import { useRef, type PointerEvent } from "react";
import styles from "./ProfileCard.module.css";

type ProfileCardProps = {
  image: string;
  imageAlt: string;
  name: string;
  role: string;
  note: string;
};

export function ProfileCard({
  image,
  imageAlt,
  name,
  role,
  note,
}: ProfileCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;

    const card = event.currentTarget;
    const bounds = card.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;

    card.dataset.active = "true";
    card.style.setProperty("--profile-rotate-x", `${(0.5 - y) * 10}deg`);
    card.style.setProperty("--profile-rotate-y", `${(x - 0.5) * 10}deg`);
    card.style.setProperty("--profile-light-x", `${x * 100}%`);
    card.style.setProperty("--profile-light-y", `${y * 100}%`);
  }

  function handlePointerLeave() {
    const card = cardRef.current;
    if (!card) return;

    card.dataset.active = "false";
    card.style.setProperty("--profile-rotate-x", "0deg");
    card.style.setProperty("--profile-rotate-y", "0deg");
    card.style.setProperty("--profile-light-x", "50%");
    card.style.setProperty("--profile-light-y", "50%");
  }

  return (
    <figure className={styles.figure}>
      <div
        ref={cardRef}
        className={styles.card}
        data-active="false"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        <div className={styles.photo}>
          <Image
            src={image}
            alt={imageAlt}
            fill
            sizes="(min-width: 768px) 33vw, 90vw"
            className={styles.image}
            priority
          />
          <div className={styles.sheen} aria-hidden="true" />
          <div className={styles.photoScrim} aria-hidden="true" />
          <div className={styles.identity}>
            <p className={styles.name}>{name}</p>
            <p className={styles.role}>{role}</p>
          </div>
          <div className={styles.rim} aria-hidden="true" />
        </div>
        <figcaption className={styles.footer}>
          <span className={styles.note}>
            <span className={styles.status} aria-hidden="true" />
            {note}
          </span>
          <a className={styles.contact} href="#contact">
            Let&apos;s connect
            <span aria-hidden="true">↗</span>
          </a>
        </figcaption>
      </div>
    </figure>
  );
}
