"use client";

import type React from "react";
import { Button } from "@/components/ui/button";

export default function ButtonsSectionHomePage() {
  // Styles factorisés
  const textStyle: React.CSSProperties = {
    fontFamily: "Barlow",
    fontWeight: 500,
    fontSize: "16px",
    lineHeight: "120%",
    letterSpacing: "1%",
    color: "rgba(10, 2, 29, 1)",
    textAlign: "center",
    marginBottom: "16px",
  };

  const cardStyle: React.CSSProperties = {
    backgroundColor: "rgba(255, 255, 255, 1)",
    borderRadius: "16px",
    padding: "24px",
    boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)",
  };

  const yellowCardStyle: React.CSSProperties = {
    backgroundColor: "#FFED00",
    borderRadius: "16px",
    padding: "24px",
    boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)",
  };

  return (
    <section className="py-16" style={{ backgroundColor: "transparent" }}>
      <div
        className="mx-4 my-8 max-w-7xl rounded-[32px] px-4 py-12 sm:mx-6 lg:mx-auto lg:my-0"
        style={{
          backgroundColor: "rgba(250, 250, 250, 1)",
          border: "1px solid rgba(236, 236, 236, 1)",
        }}
      >
        <div className="flex flex-col items-center justify-center gap-12 md:flex-row">
          {/* Premier bouton avec texte */}
          <div className="flex max-w-xs flex-col items-center" style={cardStyle}>
            <p style={textStyle}>
              Publiez rapidement votre besoin et trouvez le candidat idéal près de chez vous.
            </p>
            <Button size="lg" variant="default">
              Déposer son offre
            </Button>
          </div>

          {/* Deuxième bouton avec texte */}
          <div className="flex max-w-xs flex-col items-center" style={yellowCardStyle}>
            <p style={textStyle}>
              Rejoignez la communauté, gérez vos candidatures ou vos annonces en toute simplicité.
            </p>
            <Button size="lg" variant="tertiary">
              S'inscrire
            </Button>
          </div>

          {/* Troisième bouton avec texte */}
          <div className="flex max-w-xs flex-col items-center" style={cardStyle}>
            <p style={textStyle}>
              Visualisez en temps réel les opportunités autour de vous et postulez en un clic.
            </p>
            <Button size="lg" variant="default">
              Voir les offres
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
