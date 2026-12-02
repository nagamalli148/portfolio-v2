"use client";

import type { CSSProperties, PointerEvent, ReactNode } from "react";

type TiltCardProps = {
  children: ReactNode;
  className?: string;
};

type TiltStyles = CSSProperties & {
  "--tilt-x": string;
  "--tilt-y": string;
};

export function TiltCard({ children, className = "" }: TiltCardProps) {
  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (
      event.pointerType !== "mouse" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;

    event.currentTarget.style.setProperty("--tilt-x", `${-y * 4}deg`);
    event.currentTarget.style.setProperty("--tilt-y", `${x * 4}deg`);
  }

  function resetTilt(event: PointerEvent<HTMLDivElement>) {
    event.currentTarget.style.setProperty("--tilt-x", "0deg");
    event.currentTarget.style.setProperty("--tilt-y", "0deg");
  }

  const style: TiltStyles = {
    "--tilt-x": "0deg",
    "--tilt-y": "0deg",
  };

  return (
    <div
      className={`project-preview-tilt ${className}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      style={style}
    >
      {children}
    </div>
  );
}
