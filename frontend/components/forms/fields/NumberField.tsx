// components/forms/fields/NumberField.tsx
"use client";

import type React from "react";
import type { z } from "zod";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface NumberFieldProps {
  name: string;
  label: string;
  value: number | string;
  error: z.ZodError | null;
  required?: boolean;
  placeholder?: string;
  onChange: (value: number) => void;
  className?: string;
  min?: number;
  max?: number;
  isInfinite?: boolean;
  step?: number;
}

export const NumberField = (props: NumberFieldProps) => {
  const {
    name,
    label,
    value,
    error,
    required = false,
    placeholder = "",
    onChange,
    className,
    min,
    max,
    isInfinite = false,
    step = 1,
  } = props;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = e.target.value;

    // Si le champ est vide, on peut accepter une chaîne vide pour permettre la saisie
    if (inputValue === "") {
      onChange(0);
      return;
    }

    const numericValue = parseFloat(inputValue);

    // Vérifier si c'est un nombre valide
    if (Number.isNaN(numericValue)) {
      return; // Ne pas mettre à jour si ce n'est pas un nombre
    }

    // Appliquer les limites min/max si elles sont définies et que isInfinite est false
    if (!isInfinite) {
      if (min !== undefined && numericValue < min) {
        onChange(min);
        return;
      }
      if (max !== undefined && numericValue > max) {
        onChange(max);
        return;
      }
    }

    onChange(numericValue);
  };

  const displayValue = value === "" || value === undefined || value === null ? "" : value;

  return (
    <div className={cn("space-y-2", className)}>
      <Label htmlFor={name}>
        {label}
        {required && <span className="ml-1 text-red-500">*</span>}
      </Label>
      <Input
        id={name}
        name={name}
        type="number"
        value={displayValue}
        onChange={handleChange}
        required={required}
        placeholder={placeholder}
        min={!isInfinite ? min : undefined}
        max={!isInfinite ? max : undefined}
        step={step}
        className={cn(error && "border-red-500 focus-visible:ring-red-500")}
      />
      {error && (
        <p className="text-red-600 text-sm dark:text-red-400">{error?.errors[0].message}</p>
      )}
      {/* Affichage des limites si elles sont définies */}
      {!isInfinite && (min !== undefined || max !== undefined) && (
        <p className="text-gray-500 text-xs dark:text-gray-400">
          {min !== undefined && max !== undefined
            ? `Valeur entre ${min} et ${max}`
            : min !== undefined
              ? `Valeur minimale : ${min}`
              : `Valeur maximale : ${max}`}
        </p>
      )}
    </div>
  );
};
