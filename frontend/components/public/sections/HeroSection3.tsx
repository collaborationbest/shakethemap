"use client";

import { changaOne } from "@/app/[locale]/font";
import { Button } from "@/components/ui/button";

export default function HeroSection2() {
  return (
    <section
      className="flex min-h-screen flex-col items-center justify-center px-4 py-16 lg:min-h-[10vh]"
      style={{ backgroundColor: "transparent" }}
    >
      <div className="mx-auto max-w-4xl space-y-8 text-center">
        {/* Titre principal */}
        <div
          className={`${changaOne.className} text-center`}
          style={{
            fontWeight: 400,
            fontSize: "56px",
            lineHeight: "100%",
            letterSpacing: "1%",
            color: "rgba(10, 2, 29, 1)",
          }}
        >
          <div>ShakeTheMap</div>
          <div>Votre Job. Juste à côté</div>
          {/* <AnimatedHeadline2
                        as="h1"
                        texts={["Repérez.", "Postulez.", "Collaborez."]}
                        speed={80}
                        eraseSpeed={50}
                        pause={1500}
                    /> */}
        </div>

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

        {/* Widget texte + bouton */}
        <div className="mx-auto max-w-2xl space-y-6 rounded-2xl px-8 py-6 pt-8">
          <Button className="mx-auto block" variant="default">
            Postez une offre
          </Button>
        </div>
      </div>
    </section>
  );
}
