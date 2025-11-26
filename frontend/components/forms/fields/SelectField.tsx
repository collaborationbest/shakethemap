// components/forms/fields/SelectField.tsx
"use client";

import { useEffect } from "react";
import type { z } from "zod";

interface SelectFieldProps {
  name: string;
  label: string;
  value: string;
  error: z.ZodError | null;
  required?: boolean;
  placeholder?: string;
  options: { value: string; label: string }[];
  onChange: (value: string) => void;
  disabled?: boolean;
  helpText?: string;
}

export const SelectField = (props: SelectFieldProps) => {
  const {
    name,
    label,
    value,
    error,
    required = false,
    placeholder,
    options,
    onChange,
    disabled = false,
    helpText,
  } = props;

  // Filtrer les options pour s'assurer qu'aucune valeur n'est vide
  const validOptions = options.filter(
    (option) => option.value !== "" && option.value !== undefined && option.value !== null,
  );

  // Initialiser la première valeur par défaut si aucune valeur n'est définie et qu'il n'y a pas de placeholder
  useEffect(() => {
    if (!value && validOptions.length > 0 && !placeholder) {
      onChange(validOptions[0].value);
    }
  }, [value, validOptions, onChange, placeholder]);

  return (
    <div className="space-y-2">
      <label htmlFor={name} className="block font-medium text-gray-700 text-sm dark:text-gray-300">
        {label}
        {required && <span className="ml-1 text-red-500">*</span>}
      </label>

      <select
        id={name}
        name={name}
        value={value || ""}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        className={`block w-full rounded-lg border px-3 py-2 shadow-sm focus:border-transparent focus:outline-none focus:ring-2 ${
          error
            ? "border-red-500 focus:ring-red-500"
            : "border-gray-300 focus:ring-blue-500 dark:border-gray-600"
        }
          ${
            disabled
              ? "cursor-not-allowed bg-gray-100 text-gray-500 dark:bg-gray-700"
              : "bg-white text-gray-900 dark:bg-gray-800 dark:text-white"
          }
        `}
      >
        {/* Option placeholder */}
        {placeholder && <option value="">{placeholder}</option>}

        {/* Options principales - avec validation */}
        {validOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      {helpText && !error && <p className="text-gray-500 text-sm dark:text-gray-400">{helpText}</p>}

      {error && (
        <p className="text-red-600 text-sm dark:text-red-400">{error?.errors[0].message}</p>
      )}
    </div>
  );
};
