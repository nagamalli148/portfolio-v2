"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";

type DepthCarouselItem = {
  src: string;
  alt: string;
  caption: string;
};

type DepthCarouselProps = {
  items: DepthCarouselItem[];
};

export function DepthCarousel({ items }: DepthCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [autoplayPaused, setAutoplayPaused] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);
  const dragStartX = useRef<number | null>(null);

  const showNext = useCallback(() => {
    setActiveIndex((current) => (current + 1) % items.length);
  }, [items.length]);

  const showPrevious = useCallback(() => {
    setActiveIndex((current) => (current - 1 + items.length) % items.length);
  }, [items.length]);

  useEffect(() => {
    const carousel = carouselRef.current;

    if (!carousel) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.2 },
    );

    observer.observe(carousel);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const updateMotionPreference = () =>
      setReducedMotion(motionPreference.matches);

    updateMotionPreference();
    motionPreference.addEventListener("change", updateMotionPreference);
    return () =>
      motionPreference.removeEventListener("change", updateMotionPreference);
  }, []);

  useEffect(() => {
    if (
      reducedMotion ||
      isPaused ||
      autoplayPaused ||
      !isInView ||
      items.length < 2
    ) {
      return;
    }

    const timer = window.setInterval(showNext, 5200);
    return () => window.clearInterval(timer);
  }, [
    autoplayPaused,
    isInView,
    isPaused,
    items.length,
    reducedMotion,
    showNext,
  ]);

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      showNext();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      showPrevious();
    }
  }

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    if (event.button !== 0) {
      return;
    }

    dragStartX.current = event.clientX;
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function handlePointerUp(event: PointerEvent<HTMLDivElement>) {
    if (dragStartX.current === null) {
      return;
    }

    const distance = event.clientX - dragStartX.current;
    dragStartX.current = null;

    if (Math.abs(distance) > 48) {
      if (distance < 0) {
        showNext();
      } else {
        showPrevious();
      }
    }
  }

  return (
    <div
      ref={carouselRef}
      role="region"
      aria-label="Design process images"
      aria-roledescription="carousel"
      tabIndex={0}
      className="depth-carousel"
      onKeyDown={handleKeyDown}
      onPointerEnter={() => setIsPaused(true)}
      onPointerLeave={() => {
        setIsPaused(false);
        dragStartX.current = null;
      }}
      onFocus={() => setIsPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsPaused(false);
        }
      }}
    >
      <div
        className="depth-carousel__stage"
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          dragStartX.current = null;
        }}
        aria-live="off"
      >
        {items.map((item, index) => {
          const offset =
            (index - activeIndex + items.length + Math.floor(items.length / 2)) %
              items.length -
            Math.floor(items.length / 2);
          const distance = Math.abs(offset);

          return (
            <figure
              key={item.src}
              className="depth-carousel__slide"
              role="group"
              aria-roledescription="slide"
              aria-hidden={offset !== 0}
              aria-label={`${index + 1} of ${items.length}: ${item.caption}`}
              data-position={offset}
              data-active={distance === 0}
            >
              <div className="depth-carousel__image">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  loading="lazy"
                  sizes="(min-width: 1024px) 360px, 72vw"
                  draggable={false}
                  className="object-cover"
                />
              </div>
              <figcaption className="depth-carousel__caption">
                {item.caption}
              </figcaption>
            </figure>
          );
        })}
      </div>

      <div className="depth-carousel__controls">
        <button
          type="button"
          className="depth-carousel__arrow"
          aria-label="Previous image"
          onClick={showPrevious}
        >
          <span aria-hidden="true">←</span>
        </button>
        <div className="depth-carousel__pagination" aria-label="Choose image">
          {items.map((item, index) => (
            <button
              key={item.src}
              type="button"
              className="depth-carousel__dot"
              aria-label={`Show image ${index + 1}: ${item.caption}`}
              aria-current={index === activeIndex ? "true" : undefined}
              onClick={() => setActiveIndex(index)}
            />
          ))}
        </div>
        <button
          type="button"
          className="depth-carousel__arrow"
          aria-label="Next image"
          onClick={showNext}
        >
          <span aria-hidden="true">→</span>
        </button>
        <button
          type="button"
          className="depth-carousel__autoplay"
          aria-pressed={autoplayPaused}
          aria-label={
            autoplayPaused
              ? "Resume automatic slide rotation"
              : "Pause automatic slide rotation"
          }
          onClick={() => setAutoplayPaused((paused) => !paused)}
        >
          {autoplayPaused ? "Resume" : "Pause"} auto
        </button>
      </div>

      <p className="depth-carousel__hint">
        Drag to explore, or use arrow keys and controls.
      </p>
      <span
        className="sr-only"
        aria-live={reducedMotion || autoplayPaused || isPaused ? "polite" : "off"}
        aria-atomic="true"
      >
        {`Image ${activeIndex + 1} of ${items.length}: ${items[activeIndex]?.caption ?? ""}`}
      </span>
    </div>
  );
}
