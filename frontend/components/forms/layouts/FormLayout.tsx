// components/forms/layouts/FormLayout.tsx
"use client";

import type React from "react";
import type { FormConfig } from "@/types/forms/FormConfig";

interface FormLayoutProps {
  children: React.ReactNode;
  config: FormConfig;
  t: (key: string) => string;
}

export const FormLayout = ({ children, config, t }: FormLayoutProps) => {
  const { maxWidth = "4xl" } = config;

  const title = t("titleForm");
  const description = t("descriptionForm");

  const widthClasses = {
    sm: "max-w-sm",
    md: "max-w-md",
    lg: "max-w-lg",
    xl: "max-w-xl",
    "2xl": "max-w-2xl",
    "4xl": "max-w-4xl",
    full: "max-w-full",
  };

  return (
    <div className="flex min-h-screen">
      {/* Partie gauche - Formulaire */}
      <div className="flex flex-1 items-center justify-center py-8">
        <div className={`mx-auto w-full px-6 ${widthClasses[maxWidth]}`}>
          {/* Header */}
          {(title || description) && (
            <div className="mb-8 text-center">
              {title && <h1 className="titre">{title}</h1>}
              {description && (
                <p className="text-gray-600 text-lg dark:text-gray-300">{description}</p>
              )}
            </div>
          )}
          {children}
        </div>
      </div>

      {/* Partie droite - Image */}
      <div className="relative hidden w-1/2 lg:block">
        <div
          className="relative flex h-full w-full items-center justify-center overflow-hidden"
          style={{ backgroundColor: "#FFED00" }}
        >
          <img
            src="/map-paris.png"
            alt="Carte de Paris"
            className="absolute inset-0 h-full w-full object-cover"
            style={{ transform: "scale(2) translate(-10%, -15%)" }}
          />
          <div className="absolute inset-0" style={{ backgroundColor: "rgba(255, 237, 0, 0.9)" }} />
        </div>
      </div>
    </div>
  );
};
