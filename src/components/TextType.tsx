"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

type TextTypeProps = {
  text: string;
};

function subscribeToMotionPreference(onChange: () => void) {
  const motionPreference = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  );
  motionPreference.addEventListener("change", onChange);
  return () => motionPreference.removeEventListener("change", onChange);
}

function getMotionPreference() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function subscribeToPageVisibility(onChange: () => void) {
  document.addEventListener("visibilitychange", onChange);
  return () => document.removeEventListener("visibilitychange", onChange);
}

function getPageVisibility() {
  return document.visibilityState === "visible";
}

export function TextType({ text }: TextTypeProps) {
  const prefersReducedMotion = useSyncExternalStore(
    subscribeToMotionPreference,
    getMotionPreference,
    () => false,
  );
  const isPageVisible = useSyncExternalStore(
    subscribeToPageVisibility,
    getPageVisibility,
    () => true,
  );
  const [displayedText, setDisplayedText] = useState(text.slice(0, 1));

  useEffect(() => {
    if (prefersReducedMotion || !isPageVisible) return;

    let characterIndex = 1;
    let timeoutId = 0;

    function typeNextCharacter() {
      characterIndex += 1;
      setDisplayedText(text.slice(0, characterIndex));

      if (characterIndex < text.length) {
        timeoutId = window.setTimeout(typeNextCharacter, 55);
      }
    }

    timeoutId = window.setTimeout(typeNextCharacter, 220);

    return () => window.clearTimeout(timeoutId);
  }, [isPageVisible, prefersReducedMotion, text]);

  return (
    <span className="hero-typewriter" aria-hidden="true">
      {prefersReducedMotion || !isPageVisible ? text : displayedText}
      <span className="hero-typewriter__cursor" />
    </span>
  );
}
