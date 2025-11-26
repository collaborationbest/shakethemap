"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { marketingApi } from "@/lib/api/marketing";

interface HeroSectionPreLaunchProps {
  userType: "employee" | "employer";
}

export default function HeroSectionPreLaunch({ userType }: HeroSectionPreLaunchProps) {
  const t = useTranslations("Homepage.HeroSectionPreLaunch");
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      await marketingApi.addToWaitingList({
        email,
        role: userType === "employer" ? "pro" : "employee",
        source: "Pre-Launch Landing Page",
      });
      setIsSubmitted(true);
    } catch (err: any) {
      setError(err.message || "Une erreur est survenue");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-20 md:py-32">
      {/* Animated Background */}
      <div className="absolute inset-0 animate-gradient bg-gradient-to-br from-yellow-400 via-orange-300 to-pink-400 opacity-20"></div>
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>

      {/* Floating shapes */}
      <div className="absolute top-20 left-10 h-72 w-72 animate-blob rounded-full bg-yellow-300 opacity-30 mix-blend-multiply blur-3xl filter"></div>
      <div className="animation-delay-2000 absolute top-40 right-10 h-72 w-72 animate-blob rounded-full bg-pink-300 opacity-30 mix-blend-multiply blur-3xl filter"></div>
      <div className="animation-delay-4000 absolute bottom-20 left-1/2 h-72 w-72 animate-blob rounded-full bg-blue-300 opacity-30 mix-blend-multiply blur-3xl filter"></div>

      <div className="relative z-10 mx-auto max-w-5xl text-center">
        {/* Badge */}
        <div className="mb-8 inline-flex animate-bounce-slow items-center rounded-full bg-gradient-to-r from-yellow-400 to-orange-400 px-6 py-3 font-bold text-gray-900 text-sm shadow-lg">
          <span className="mr-3 h-3 w-3 animate-pulse rounded-full bg-white"></span>🎉 {t("badge")}
        </div>

        {/* Main Title */}
        <h1
          className="titre mb-8 animate-fade-in bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-clip-text text-transparent leading-tight"
          style={{
            fontSize: "clamp(2.5rem, 6vw, 5rem)",
            fontWeight: 700,
            lineHeight: "105%",
          }}
        >
          {t("title")}
        </h1>

        {/* Subtitle */}
        <p
          className="texte-normal mx-auto mb-12 max-w-3xl animate-fade-in-delayed text-gray-700"
          style={{
            fontSize: "clamp(1.125rem, 2.5vw, 1.5rem)",
            lineHeight: "150%",
            fontWeight: 400,
          }}
        >
          {t("subtitle")}
        </p>

        {/* Email Form or Success Message */}
        {!isSubmitted ? (
          <form
            onSubmit={handleSubmit}
            className="mx-auto max-w-xl animate-fade-in-delayed space-y-4"
          >
            <div className="flex flex-col gap-4 rounded-2xl border-4 border-yellow-400 bg-white p-2 shadow-2xl sm:flex-row">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="votre.email@exemple.com"
                required
                className="flex-1 rounded-xl border-0 bg-gray-50 px-6 py-4 text-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
              <Button
                type="submit"
                disabled={isLoading}
                className="transform whitespace-nowrap rounded-xl px-10 py-4 font-bold text-lg shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl"
                style={{
                  backgroundColor: "#FFED00",
                  color: "#000",
                  border: "3px solid #FFD700",
                }}
              >
                {isLoading ? "⏳ En cours..." : `🚀 ${t("button")}`}
              </Button>
            </div>
            {error && (
              <p className="rounded-lg bg-red-50 px-4 py-2 font-semibold text-red-600 text-sm">
                ⚠️ {error}
              </p>
            )}
          </form>
        ) : (
          <div className="mx-auto max-w-xl animate-scale-in space-y-4 rounded-2xl border-4 border-green-400 bg-gradient-to-br from-green-50 to-emerald-50 p-8 shadow-2xl">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-green-400 to-emerald-500 shadow-lg">
              <svg
                className="h-10 w-10 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={3}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <p className="font-bold text-2xl text-green-800">✓ {t("success_title")}</p>
            <p className="text-green-700 text-lg">{t("success_message")}</p>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes blob {
          0%,
          100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        @keyframes bounce-slow {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        .animate-bounce-slow {
          animation: bounce-slow 3s infinite;
        }
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.8s ease-out;
        }
        .animate-fade-in-delayed {
          animation: fade-in 0.8s ease-out 0.2s both;
        }
        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-scale-in {
          animation: scale-in 0.5s ease-out;
        }
      `}</style>
    </section>
  );
}
