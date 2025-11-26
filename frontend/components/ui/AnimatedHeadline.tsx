"use client";

import { useEffect, useState } from "react";

type AnimatedHeadlineProps<T extends keyof JSX.IntrinsicElements = "h1"> = {
  text: string;
  speed?: number; // Vitesse de frappe
  eraseSpeed?: number; // Vitesse d'effacement
  pause?: number; // Pause entre écrire et effacer
  className?: string;
  as?: T;
  showCaret?: boolean;
};

export function AnimatedHeadline<T extends keyof JSX.IntrinsicElements = "h1">({
  text,
  speed = 150,
  eraseSpeed = 80,
  pause = 1000,
  className,
  as,
  showCaret = true,
}: AnimatedHeadlineProps<T>) {
  const Tag = (as || "h1") as any;
  const [displayed, setDisplayed] = useState("");
  const [phase, setPhase] = useState<"typing" | "pausing" | "erasing">("typing");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    let timer: NodeJS.Timeout;

    if (phase === "typing") {
      if (index < text.length) {
        timer = setTimeout(() => setIndex((i) => i + 1), speed);
      } else {
        setPhase("pausing");
        timer = setTimeout(() => setPhase("erasing"), pause);
      }
    }

    if (phase === "erasing") {
      if (index > 0) {
        timer = setTimeout(() => setIndex((i) => i - 1), eraseSpeed);
      } else {
        setPhase("typing");
      }
    }

    setDisplayed(text.slice(0, index));

    return () => clearTimeout(timer);
  }, [index, phase, text, speed, eraseSpeed, pause]);

  return (
    <>
      <Tag className={className}>
        {displayed}
        {showCaret && (
          <span aria-hidden="true" className={`-ml-[0.1ch] animated-caret inline-block w-[0.6ch]`}>
            |
          </span>
        )}
      </Tag>

      <style jsx>{`
        @keyframes blinkCaret {
          0%,
          49% {
            opacity: 1;
          }
          50%,
          100% {
            opacity: 0;
          }
        }
        .animated-caret {
          animation: blinkCaret 0.5s step-end infinite;
        }
      `}</style>
    </>
  );
}
