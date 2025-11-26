"use client";

import type React from "react";
import { Button } from "@/components/ui/button";

export default function WhatYouGetSectionPro() {
  // Styles factorisés
  const titleStyle: React.CSSProperties = {
    fontFamily: "Changa One",
    fontWeight: 400,
    fontSize: "32px",
    lineHeight: "98%",
    letterSpacing: "1%",
    color: "rgba(10, 2, 29, 1)",
  };

  const textStyle: React.CSSProperties = {
    fontFamily: "Barlow",
    fontWeight: 500,
    fontSize: "16px",
    lineHeight: "100%",
    letterSpacing: "1%",
    color: "rgba(10, 2, 29, 1)",
  };

  const cardStyle: React.CSSProperties = {
    boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)",
  };

  // Composant Card réutilisable
  // biome-ignore lint/correctness/noNestedComponentDefinitions: <>
  const Card = ({ className = "col-span-1 row-span-1" }: { feature: any; className?: string }) => (
    <div
      className={`${className} flex h-full min-h-[150px] flex-col rounded-2xl p-6`}
      style={cardStyle}
    >
      <p className="mb-4 flex-grow" style={textStyle}>
        Parcours la map et trouve le job qui te convient !
      </p>
      <Button variant="default" onClick={() => console.log("Inscription")}>
        Voir les offres
      </Button>
    </div>
  );

  return (
    <section className="py-16" style={{ backgroundColor: "transparent" }}>
      <div
        className="mx-4 my-8 max-w-7xl rounded-[32px] px-4 py-12 sm:mx-6 lg:mx-auto lg:my-0"
        style={{
          border: "1px solid rgba(236, 236, 236, 1)",
        }}
      >
        <div className="col-span-1 row-span-1 mb-8 flex items-center justify-center">
          <h2 style={titleStyle}>Tu passes à l'action ?</h2>
        </div>

        {/* Version desktop */}
        <div
          className="hidden gap-6 lg:grid lg:grid-cols-3"
          style={{ gridTemplateRows: "auto 1fr" }}
        >
          <Card feature={{ title: "", description: "" }} className="opacity-0" />
          <Card feature={{ title: "Exemple", description: "Description de l’offre" }} />
          <Card feature={{ title: "", description: "" }} className="opacity-0" />
        </div>

        {/* Version mobile */}
        <div className="mx-auto max-w-md lg:hidden">
          <div className="space-y-6">
            {[{ title: "Exemple", description: "Description de l’offre" }].map((feature, index) => (
              <Card key={index} feature={feature} className="w-full" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
