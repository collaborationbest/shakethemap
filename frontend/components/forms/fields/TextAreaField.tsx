// components/forms/fields/TextAreaField.tsx

"use client";

import type { z } from "zod";
import { Label } from "@/components/ui/label";
import { TextAreaAI } from "@/features/ai/components/TextAreaAI";
import { cn } from "@/lib/utils";

interface TextAreaFieldProps {
  name: string;
  label: string;
  value: string;
  error: z.ZodError | null;
  required?: boolean;
  placeholder?: string;
  onChange: (value: string) => void;
  className?: string;
  rows?: number;
  type?: "profile" | "offer";
}

export const TextAreaField = (props: TextAreaFieldProps) => {
  const {
    name,
    label,
    value,
    error,
    required = false,
    placeholder = "",
    onChange,
    className,
    rows = 4,
    type,
  } = props;
  let context = "";
  if (type === "offer") {
    context = `
      Tu es un assistant qui ameliore les textes en français. Réponds uniquement avec le texte ameliore, sans explications supplémentaires.
      Pour le contexte, l'utilisateur essaye de remplir son formulaire de creation d'offre pour le champ ${name}. voici le contexte :
      Il va t envoyer ce qu il a deja fait, corrige le texte en restant dans un ton professionnel. Developpe le texte le plus possible.
      `;
  } else if (type === "profile") {
    context = `
      Tu es un assistant qui ameliore les textes en français. Réponds uniquement avec le texte ameliore, sans explications supplémentaires.
      Pour le contexte, l'utilisateur essaye de remplir son formulaire de creation de profil candidat pour le champ ${name}. voici le contexte :
      Il va t envoyer ce qu il a deja fait, corrige le texte en restant dans un ton professionnel. Developpe le texte le plus possible.
      `;
  }

  return (
    <div className={cn("space-y-2", className)}>
      <Label htmlFor={name}>
        {label}
        {required && <span className="ml-1 text-red-500">*</span>}
      </Label>
      <TextAreaAI
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        placeholder={placeholder}
        rows={rows}
        context={context}
        className={cn(error && "border-red-500 focus-visible:ring-red-500")}
      />
      {error && (
        <p className="text-red-600 text-sm dark:text-red-400">
          {error?.errors?.length > 0 ? error?.errors[0].message : "Valeur invalide"}
        </p>
      )}
    </div>
  );
};
