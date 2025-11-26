"use client";

import dynamic from "next/dynamic";
import { changaOne } from "@/app/[locale]/font";
import { Button } from "@/components/ui/button";

const _AnimatedHeadline2 = dynamic(
  () => import("@/components/ui/AnimatedHeadline2").then((mod) => mod.AnimatedHeadline2),
  {
    ssr: false,
  },
);

export default function HeroSection() {
  return (
    <section
      className="flex min-h-screen flex-col items-center justify-center px-4 py-16 lg:min-h-[65vh]"
      style={{ backgroundColor: "transparent" }}
    >
      <div className="mx-auto max-w-4xl space-y-8 text-center">
        {/* Titre principal */}
        <h1
          className={`${changaOne.className} text-center`}
          style={{
            fontWeight: 400,
            fontSize: "56px",
            lineHeight: "100%",
            letterSpacing: "1%",
            color: "rgba(10, 2, 29, 1)",
          }}
        >
          ShakeTheMap
          <br />
          Repérez, Postulez, Collaborez
        </h1>

        {/* Sous-titre */}
        <h2
          className="barlow text-center"
          style={{
            fontWeight: 700,
            fontSize: "24px",
            lineHeight: "100%",
            letterSpacing: "1%",
            color: "rgba(10, 2, 29, 1)",
          }}
        >
          La plateforme qui connecte instantanément employeurs et candidats.
        </h2>

        {/* Texte descriptif */}
        <p
          className="barlow mx-auto max-w-3xl text-center"
          style={{
            fontWeight: 500,
            fontSize: "16px",
            lineHeight: "100%",
            letterSpacing: "1%",
            color: "rgba(10, 2, 29, 1)",
          }}
        >
          Offres visibles, échanges directs, embauche rapide — avec l'aide d'un assistant IA pour
          rédiger vos annonces ou vos profils en quelques clics.
        </p>

        {/* Widget texte + bouton avec fond blanc */}
        <div className="mx-auto max-w-2xl space-y-6 rounded-2xl px-8 py-6 pt-8">
          <Button className="mx-auto block" variant="default">
            Postez une offre
          </Button>
        </div>
      </div>
    </section>
  );
}
