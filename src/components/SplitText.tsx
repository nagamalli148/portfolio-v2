import type { CSSProperties } from "react";

type SplitTextProps = {
  text: string;
};

export function SplitText({ text }: SplitTextProps) {
  let wordIndex = 0;

  return (
    <span aria-label={text}>
      {text.split(/(\s+)/).map((part, index) => {
        if (/^\s+$/.test(part)) {
          return part;
        }

        const delay = Math.min(wordIndex++, 10) * 35;

        return (
          <span
            key={`${part}-${index}`}
            aria-hidden="true"
            className="split-text-word"
            style={{ animationDelay: `${delay}ms` } satisfies CSSProperties}
          >
            {part}
          </span>
        );
      })}
    </span>
  );
}
