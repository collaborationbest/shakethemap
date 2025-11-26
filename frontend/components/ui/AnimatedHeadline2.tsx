"use client";

import { useEffect, useState } from "react";

type AnimatedHeadlineProps<T extends keyof JSX.IntrinsicElements = "h1"> = {
  texts: string[]; // Tableau de phrases
  speed?: number; // Vitesse de frappe
  eraseSpeed?: number; // Vitesse d'effacement
  pause?: number; // Pause après écriture complète
  className?: string;
  as?: T;
  showCaret?: boolean;
};

export function AnimatedHeadline2<T extends keyof JSX.IntrinsicElements = "h1">({
  texts,
  speed = 150,
  eraseSpeed = 80,
  pause = 0,
  className,
  as,
  showCaret = true,
}: AnimatedHeadlineProps<T>) {
  const Tag = (as || "h1") as any;

  const [displayed, setDisplayed] = useState("");
  const [phase, setPhase] = useState<"typing" | "pausing" | "erasing">("typing");
  const [index, setIndex] = useState(0); // position dans le texte courant
  const [textIndex, setTextIndex] = useState(0); // quel texte du tableau

  const currentText = texts[textIndex % texts.length];

  useEffect(() => {
    let timer: NodeJS.Timeout;

    if (phase === "typing") {
      if (index < currentText.length) {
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
        setTextIndex((prev) => (prev + 1) % texts.length);
        setPhase("typing");
      }
    }

    setDisplayed(currentText.slice(0, index));

    return () => clearTimeout(timer);
  }, [index, phase, currentText, speed, eraseSpeed, pause, texts.length]);

  return (
    <>
      <Tag className={className}>
        {displayed}
        {showCaret && (
          <span aria-hidden="true" className="-ml-[0.1ch] animated-caret inline-block w-[0.6ch]">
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
