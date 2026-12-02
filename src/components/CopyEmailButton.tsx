"use client";

import { useState } from "react";

type CopyEmailButtonProps = {
  email: string;
};

export function CopyEmailButton({ email }: CopyEmailButtonProps) {
  const [copyState, setCopyState] = useState<
    "idle" | "copied" | "unavailable" | "failed"
  >("idle");

  async function handleCopy() {
    if (!navigator.clipboard?.writeText) {
      setCopyState("unavailable");
      return;
    }

    try {
      await navigator.clipboard.writeText(email);
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
  }

  const message = {
    idle: "",
    copied: "Email copied",
    unavailable: "Clipboard unavailable; use the email link.",
    failed: "Couldn't copy; use the email link.",
  }[copyState];

  return (
    <div className="flex shrink-0 flex-col items-end justify-center gap-1">
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex min-h-11 items-center justify-center rounded-full border border-zinc-700 px-4 py-2 text-sm font-medium text-zinc-200 transition-colors hover:border-emerald-400 hover:text-emerald-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white motion-reduce:transition-none"
        aria-label={`Copy email address ${email}`}
      >
        {copyState === "copied" ? "Copied" : "Copy email"}
      </button>
      <span
        className="max-w-40 text-right text-xs text-zinc-400"
        role="status"
        aria-live="polite"
      >
        {message}
      </span>
    </div>
  );
}
