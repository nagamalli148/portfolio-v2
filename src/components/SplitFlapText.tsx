import type { CSSProperties } from "react";

type SplitFlapTextProps = {
  text: string;
};

export function SplitFlapText({ text }: SplitFlapTextProps) {
  let characterIndex = 0;

  return (
    <span aria-label={text}>
      {text.split(/(\s+)/).map((part, partIndex) => {
        if (/^\s+$/.test(part)) return part;

        return (
          <span
            key={`${part}-${partIndex}`}
            aria-hidden="true"
            className="split-flap-word"
          >
            {Array.from(part).map((character, index) => {
              const delay = Math.min(characterIndex++, 44) * 48;

              return (
                <span
                  key={`${character}-${index}`}
                  className="split-flap-character"
                  style={{ animationDelay: `${delay}ms` } satisfies CSSProperties}
                >
                  {character}
                </span>
              );
            })}
          </span>
        );
      })}
    </span>
  );
}
