"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Button } from "./ui/button";

interface LoadingScreenProps {
  onLoadingComplete: () => void;
}

export default function LoadingScreen({ onLoadingComplete }: LoadingScreenProps) {
  const [isVisible, setIsVisible] = useState(true);
  const router = useRouter();
  const fullTitle = "L'emploi en 1 clic !";
  const [displayed, setDisplayed] = useState("");

  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const daysIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // --- helpers
  const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const getTargetDate = (now: Date) => new Date(now.getFullYear(), 7, 27); // 27 août
  const calcDaysLeft = () => {
    const now = new Date();
    const target = startOfDay(getTargetDate(now));
    const today = startOfDay(now);
    const diffMs = target.getTime() - today.getTime();
    return Math.max(0, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));
  };

  const clearTimers = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    if (daysIntervalRef.current) {
      clearInterval(daysIntervalRef.current);
      daysIntervalRef.current = null;
    }
  };

  const finishLoading = () => {
    clearTimers();
    closeTimeoutRef.current = setTimeout(() => {
      document.body.style.overflow = ""; // réactive le scroll
      onLoadingComplete();
      setIsVisible(false);
    }, 300);
  };

  // Animation texte
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setDisplayed(fullTitle.slice(0, i + 1));
      i++;
      if (i >= fullTitle.length) clearInterval(interval);
    }, 80);
    return () => clearInterval(interval);
  }, []);

  // Compteur
  useEffect(() => {
    daysIntervalRef.current = setInterval(
      () => {
        const next = calcDaysLeft();
        if (next === 0 && daysIntervalRef.current) {
          clearInterval(daysIntervalRef.current);
          daysIntervalRef.current = null;
        }
      },
      60 * 60 * 1000,
    );
    return clearTimers;
  }, []);

  // Timer global
  useEffect(() => {
    document.body.style.overflow = "hidden"; // bloque le scroll
    window.scrollTo(0, 0); // force en haut
    closeTimeoutRef.current = setTimeout(finishLoading, 10000); // 10 secondes minimum
    return clearTimers;
  }, [onLoadingComplete]);

  if (!isVisible) return null;

  const isTypingDone = displayed.length === fullTitle.length;

  return (
    // biome-ignore lint/a11y/useFocusableInteractive: <>
    // biome-ignore lint/a11y/useSemanticElements: <>
    <div
      //onClick={finishLoading}
      role="button"
      aria-label="Fermer l'écran de chargement"
      className={`fixed inset-0 z-[9999] flex items-center justify-center bg-white ${
        isVisible ? "opacity-100" : "opacity-0"
      } animate-bg-flash cursor-pointer`}
    >
      <div className="flex flex-col items-center justify-center space-y-4">
        <img
          src="/logo.svg"
          alt="ShakeTheMap Logo"
          className="pointer-events-none h-48 w-48 object-contain sm:h-64 sm:w-64"
        />

        <div className="pointer-events-none text-center">
          <h2
            className="font-bold text-5xl leading-tight"
            style={{ fontFamily: "Changa One", color: "rgba(10, 2, 29, 1)" }}
            aria-live="polite"
          >
            {displayed}
            <span
              className={`-ml-[0.1ch] inline-block w-[0.6ch] ${
                isTypingDone ? "opacity-0" : "opacity-100"
              } typing-caret`}
              aria-hidden="true"
            >
              |
            </span>
          </h2>
        </div>

        {/* Boutons d'action */}
        <div className="pointer-events-auto mt-8 flex flex-col gap-4 sm:flex-row">
          <Button
            onClick={() => {
              //finishLoading();
              router.push("/?type=candidate");
            }}
            className="rounded-lg bg-yellow-400 px-8 py-4 font-semibold text-black text-lg transition-colors duration-200 hover:bg-yellow-500"
            style={{ backgroundColor: "#FFED00" }}
          >
            Je cherche du travail
          </Button>
          <Button
            onClick={() => {
              //finishLoading();
              router.push("/?type=pro");
            }}
            className="rounded-lg border-2 border-black bg-white px-8 py-4 font-semibold text-black text-lg transition-colors duration-200 hover:bg-gray-100"
          >
            Je veux déposer une offre
          </Button>
        </div>
      </div>
    </div>
  );
}
