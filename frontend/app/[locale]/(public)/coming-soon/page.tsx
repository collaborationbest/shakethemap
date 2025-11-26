"use client";

import { useSearchParams } from "next/navigation";
import type React from "react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { marketingApi, type WaitingListEntry } from "@/lib/api/marketing";

export default function ComingSoonPage() {
  const searchParams = useSearchParams();
  const roleFromParams = searchParams.get("role") as "employee" | "pro" | null;
  const role = roleFromParams === "pro" ? "pro" : "employee";

  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const data: WaitingListEntry = { email, role };
      await marketingApi.addToWaitingList(data);
      setIsSubmitted(true);
      setEmail("");
      setTimeout(() => setIsSubmitted(false), 5000);
    } catch (error: any) {
      console.error("Erreur lors de l'ajout à la waiting list:", error);
      setError(error.message || "Une erreur est survenue. Veuillez réessayer.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center">
      <main className="flex min-h-screen flex-col items-center justify-center bg-transparent px-4 py-6 sm:px-6 sm:py-12 md:py-16 lg:px-8 lg:py-20">
        <div className="w-full max-w-4xl space-y-4 text-center sm:space-y-6 md:space-y-8">
          {/* Titre principal */}
          <h1 className="title-section">Bientôt disponible !</h1>

          {/* Sous-titre */}
          <p
            className="mx-auto max-w-xs px-2 text-center text-gray-700 sm:max-w-md sm:px-4 md:max-w-lg lg:max-w-2xl"
            style={{
              fontSize: "clamp(14px, 2.5vw, 22px)",
              lineHeight: "140%",
              fontWeight: 400,
            }}
          >
            ShakeTheMap arrive bientôt au Luxembourg et sa grande région ! Soyez parmi les premiers
            à découvrir notre plateforme révolutionnaire de mise en relation entre candidats et
            employeurs.
          </p>

          {/* Formulaire d'email */}
          <div className="mx-auto max-w-lg space-y-2 px-2 sm:space-y-3">
            {!isSubmitted ? (
              <form onSubmit={handleEmailSubmit}>
                <div className="flex flex-col gap-2 sm:relative sm:flex-row sm:gap-0">
                  <Input
                    type="email"
                    placeholder="Entrez votre email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="email"
                    required
                    disabled={isLoading}
                    className="h-10 w-full rounded-lg border-2 border-gray-300 px-3 text-sm placeholder:text-gray-500 focus:border-[#FFED00] focus:outline-none focus:ring-2 focus:ring-[#FFED00] focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 sm:h-12 sm:rounded-xl sm:px-4 sm:text-base md:h-14 md:pr-36 lg:pr-44"
                  />
                  <Button
                    type="submit"
                    variant="default"
                    disabled={isLoading}
                    className="h-10 w-full whitespace-nowrap rounded-lg px-3 font-medium text-xs shadow-sm transition-shadow hover:shadow-md disabled:cursor-not-allowed disabled:opacity-50 sm:absolute sm:top-1 sm:right-1 sm:h-10 sm:w-auto sm:rounded-lg sm:px-4 sm:text-sm md:top-1.5 md:right-1.5 md:h-11 md:px-5 md:text-base"
                  >
                    {isLoading ? "En cours..." : "Être notifié"}
                  </Button>
                </div>

                {/* Message d'erreur */}
                {error && (
                  <div className="rounded-lg border border-red-400 bg-red-100 px-4 py-3 text-red-700 text-sm">
                    {error}
                  </div>
                )}
              </form>
            ) : (
              <div className="rounded-lg border border-green-400 bg-green-100 px-4 py-3 text-green-700">
                ✓ Merci ! Vous serez notifié dès le lancement.
              </div>
            )}

            {/* Texte waiting list */}
            <p className="px-1 text-center text-gray-500 text-xs sm:px-2 sm:text-sm">
              Rejoignez notre liste d'attente pour être averti en avant-première du lancement de
              ShakeTheMap
            </p>
          </div>

          {/* Features preview */}

          {/* Contact info */}
          <div className="mt-12 text-center">
            <p className="text-gray-600 text-sm">
              Des questions ? Contactez-nous à{" "}
              <a href="mailto:contact@shakethemap.com" className="text-blue-600 hover:underline">
                contact@shakethemap.lu
              </a>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
