"use client";

export default function WhatYouGetSectionHomePage() {
  // Styles factorisés
  const titleStyle = {
    fontFamily: "Changa One",
    fontWeight: 400,
    fontSize: "32px",
    lineHeight: "98%",
    letterSpacing: "1%",
    color: "rgba(10, 2, 29, 1)",
  };

  const subtitleStyle = {
    fontFamily: "Barlow",
    fontWeight: 700,
    fontSize: "24px",
    lineHeight: "100%",
    letterSpacing: "1%",
    color: "rgba(10, 2, 29, 1)",
  };

  const textStyle = {
    fontFamily: "Barlow",
    fontWeight: 500,
    fontSize: "16px",
    lineHeight: "100%",
    letterSpacing: "1%",
    color: "rgba(10, 2, 29, 1)",
  };

  const baseCardStyle = {
    boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)",
  };

  // Composant Card réutilisable
  // biome-ignore lint/correctness/noNestedComponentDefinitions: <>
  const Card = ({
    feature,
    className = "col-span-1 row-span-1",
    variant = "white",
  }: {
    feature: any;
    className?: string;
    variant?: string;
  }) => {
    const backgroundColor =
      variant === "yellow" ? "rgba(255, 237, 0, 0.6)" : "rgba(255, 255, 255, 1)";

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

  const features = [
    {
      title: "Une messagerie instantanée intégrée",
      description:
        "Employeurs et personnes en recherche d'emploi peuvent échanger directement, sans intermédiaire...",
    },
    {
      title: "Un accès direct à l'emploi, sans détour",
      description: "Plus besoin de passer par des démarches longues ou des systèmes opaques...",
    },
    {
      title: "Une plateforme inclusive et fluide",
      description: "Quel que soit votre profil ou le type de contrat recherché...",
    },
    {
      title: "Un outil pensé pour le terrain",
      description:
        "ShakeTheMap a été conçu avec ceux qui vivent la réalité des métiers au quotidien...",
    },
    {
      title: "Une vision géographique de l'emploi",
      description: "Visualisez les opportunités autour de vous ou sur votre trajet...",
    },
    {
      title: "Un seul canal pour gérer vos candidatures",
      description: "Les employeurs reçoivent tous les messages au même endroit...",
    },
    {
      title: "Un espace en constante évolution",
      description: "La plateforme s'enrichit en permanence...",
    },
    {
      title: "Un assistant IA pour vous guider",
      description:
        "Que vous soyez employeur ou en recherche d'emploi, ShakeTheMap vous accompagne...",
    },
  ];

  return (
    <section className="py-16" style={{ backgroundColor: "transparent" }}>
      <div className="mx-auto max-w-7xl px-4">
        {/* Version desktop */}
        <div
          className="hidden gap-6 lg:grid lg:grid-cols-3"
          style={{ gridTemplateRows: "auto 1fr 1fr 1fr" }}
        >
          <div className="col-span-1 row-span-1 mb-8 flex items-center justify-center">
            <h2 style={titleStyle}>Ce que ShakeTheMap vous apporte</h2>
          </div>

          {/* Exemple avec variante jaune */}
          <Card feature={features[1]} className="col-span-2 row-span-1" variant="yellow" />
          <Card feature={features[2]} variant="white" />
          <Card feature={features[0]} className="col-span-2 row-span-1" variant="white" />
          <Card feature={features[3]} variant="white" />
          <Card feature={features[4]} variant="yellow" />
          <Card feature={features[5]} variant="white" />
          <Card feature={features[6]} variant="yellow" />
          <Card feature={features[7]} className="col-span-2 row-span-1" variant="white" />
        </div>

        {/* Version mobile */}
        <div className="mx-auto max-w-md lg:hidden">
          <div className="mb-8 text-center">
            <h2 style={titleStyle}>Ce que ShakeTheMap vous apporte</h2>
          </div>
          <div className="space-y-6">
            {features.map((feature, index) => (
              <Card
                key={index}
                feature={feature}
                variant={index % 2 === 0 ? "yellow" : "white"} // Exemple alternance
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
