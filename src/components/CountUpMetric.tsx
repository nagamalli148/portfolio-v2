"use client";

import { useEffect, useRef } from "react";

type CountUpMetricProps = {
  value: string;
  label: string;
  className?: string;
};

const animationDuration = 900;

export function CountUpMetric({
  value,
  label,
  className = "text-2xl",
}: CountUpMetricProps) {
  const valueRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = valueRef.current;
    const match = value.match(/^([^0-9]*)(\d+(?:\.\d+)?)(.*)$/);

    if (!element) {
      return;
    }

    if (
      !match ||
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const [, prefix, numericValue, suffix] = match;
    const target = Number(numericValue);
    const decimals = numericValue.split(".")[1]?.length ?? 0;
    let frame = 0;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          return;
        }

        const targetElement = entry.target;

        if (!(targetElement instanceof HTMLSpanElement)) {
          return;
        }

        observer.disconnect();
        const startTime = performance.now();
        targetElement.textContent = `${prefix}${(0).toFixed(decimals)}${suffix}`;

        function animate(now: number) {
          const progress = Math.min(
            (now - startTime) / animationDuration,
            1,
          );
          const easedProgress = 1 - (1 - progress) ** 3;
          const currentValue = target * easedProgress;

          targetElement.textContent = `${prefix}${currentValue.toFixed(decimals)}${suffix}`;

          if (progress < 1) {
            frame = requestAnimationFrame(animate);
          } else {
            targetElement.textContent = value;
          }
        }

        frame = requestAnimationFrame(animate);
      },
      { threshold: 0.6 },
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return (
    <strong
      aria-label={`${value} — ${label}`}
      className={`block tabular-nums ${className}`}
    >
      <span ref={valueRef} aria-hidden="true">
        {value}
      </span>
    </strong>
  );
}
