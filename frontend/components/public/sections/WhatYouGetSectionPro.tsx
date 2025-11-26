"use client";

import type React from "react";

type Feature = { title: string; description: string };
type CardProps = {
  feature: Feature;
  className?: string;
  variant?: "white" | "yellow";
};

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

  const subtitleStyle: React.CSSProperties = {
    fontFamily: "Barlow",
    fontWeight: 700,
    fontSize: "24px",
    lineHeight: "100%",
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

  const baseCardStyle: React.CSSProperties = {
    boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)",
  };

  // Composant Card réutilisable
  // biome-ignore lint/correctness/noNestedComponentDefinitions: <>
  const Card = (props: CardProps) => {
    const { feature, className = "col-span-1 row-span-1", variant = "white" } = props;
    const backgroundColor = variant === "yellow" ? "#FFED00" : "rgba(255, 255, 255, 1)";

    return (
      <div
        className={`${className} flex h-full min-h-[150px] flex-col rounded-2xl p-6`}
        style={{ ...baseCardStyle, backgroundColor }}
      >
        <h3 className="mb-4" style={subtitleStyle}>
          {feature.title}
        </h3>
        <p className="flex-grow" style={textStyle}>
          {feature.description}
        </p>
      </div>
    );
  };

  const features: Feature[] = [
    {
      title: "Une messagerie instantanée intégrée",
      description:
        "Employeurs et personnes en recherche d'emploi peuvent échanger directement, sans intermédiaire. Une offre vous intéresse ? Envoyez un message, posez une question, prenez contact.",
    },
    {
      title: "Un accès direct à l'emploi, sans détour",
      description:
        "Plus besoin de passer par des démarches longues ou des systèmes opaques. Les opportunités apparaissent en temps réel sur une carte interactive. C'est visible, simple et immédiat.",
    },
    {
      title: "Une plateforme inclusive et fluide",
      description:
        "Quel que soit votre profil ou le type de contrat recherché (temps plein, partiel, mission ponctuelle ou emploi durable), ShakeTheMap facilite la mise en relation. Pas besoin de CV ni de lettre de motivation pour amorcer le dialogue.",
    },
    {
      title: "Un outil pensé pour le terrain",
      description:
        "ShakeTheMap a été conçu avec ceux qui vivent la réalité des métiers au quotidien : restaurateurs, artisans, commerçants, logisticiens, agents d'entretien, professionnels du bâtiment, etc.",
    },
    {
      title: "Une vision géographique de l'emploi",
      description:
        "Visualisez les opportunités autour de vous ou sur votre trajet. Que vous soyez frontalier, mobile ou local, vous adaptez votre recherche à votre réalité quotidienne.",
    },
    {
      title: "Un seul canal pour gérer vos candidatures",
      description:
        "Les employeurs reçoivent tous les messages au même endroit, dans une interface claire. Plus nécessaire de gérer plusieurs canaux séparément.",
    },
    {
      title: "Un espace en constante évolution",
      description:
        "La plateforme s'enrichit en permanence, intégrant de nouveaux secteurs et de nouvelles fonctionnalités, toujours avec la même logique : simplicité, efficacité, accessibilité.",
    },
    {
      title: "Un assistant IA pour vous guider",
      description:
        "Que vous soyez employeur ou en recherche d'emploi, ShakeTheMap vous accompagne dès les premières étapes grâce à un assistant intelligent. Rédigez une offre d'emploi claire et attractive en quelques clics, ou créez un profil candidat valorisant vos compétences, sans avoir à partir d'une page blanche. Notre IA vous suggère les bonnes formulations, anticipe les besoins des recruteurs, et fluidifie les échanges pour que vous gagniez du temps et en pertinence.",
    },
  ];

  return (
    <section className="lg:py-16" style={{ backgroundColor: "transparent" }}>
      <div
        className="mx-4 my-8 max-w-7xl rounded-[32px] px-4 py-12 sm:mx-6 lg:mx-auto lg:my-0"
        style={{
          backgroundColor: "rgba(250, 250, 250, 1)",
          border: "1px solid rgba(236, 236, 236, 1)",
        }}
      >
        {/* Titre */}
        <div className="mb-8 text-center">
          <h2 style={titleStyle}>Ce que ShakeTheMap vous apporte</h2>
        </div>

        {/* Version desktop - Grid 3 colonnes */}
        <div
          className="hidden gap-6 lg:grid lg:grid-cols-3"
          style={{ gridTemplateRows: "auto 1fr" }}
        >
          <Card feature={features[1]} variant="white" />
          <Card feature={features[2]} variant="yellow" />
          <Card feature={features[0]} variant="white" />
        </div>

        {/* Version mobile - list */}
        <div className="mx-auto max-w-md lg:hidden">
          <div className="space-y-6">
            <Card feature={features[1]} variant="white" />
            <Card feature={features[2]} variant="yellow" />
            <Card feature={features[0]} variant="white" />
          </div>
        </div>
      </div>
    </section>
  );
}
