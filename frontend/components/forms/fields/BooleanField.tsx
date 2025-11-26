// components/forms/fields/BooleanField.tsx
"use client";

import type { z } from "zod";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface BooleanFieldProps {
  name: string;
  label: string;
  value: boolean;
  error: z.ZodError | null;
  required?: boolean;
  onChange: (value: boolean) => void;
  className?: string;
  disabled?: boolean;
  helpText?: string;
  variant?: "checkbox" | "toggle" | "radio";
  trueLabel?: string;
  falseLabel?: string;
}

export const BooleanField = (props: BooleanFieldProps) => {
  const {
    name,
    label,
    value,
    error,
    required = false,
    onChange,
    className,
    disabled = false,
    helpText,
    variant = "checkbox",
    trueLabel = "Oui",
    falseLabel = "Non",
  } = props;

  const handleChange = (newValue: boolean) => {
    if (!disabled) {
      onChange(newValue);
    }
  };

  if (variant === "radio") {
    return (
      <div className={cn("space-y-2", className)}>
        <Label htmlFor={name}>
          {label}
          {required && <span className="ml-1 text-red-500">*</span>}
        </Label>

        <div className="flex gap-4">
          <label className="flex cursor-pointer items-center space-x-2">
            <input
              type="radio"
              name={name}
              checked={value === true}
              onChange={() => handleChange(true)}
              disabled={disabled}
              className={cn(
                "h-4 w-4 border-gray-300 bg-gray-100 text-blue-600 focus:ring-blue-500",
                error && "border-red-500 focus:ring-red-500",
                disabled && "cursor-not-allowed opacity-50",
              )}
            />
            <span className="font-medium text-gray-700 text-sm dark:text-gray-300">
              {trueLabel}
            </span>
          </label>

          <label className="flex cursor-pointer items-center space-x-2">
            <input
              type="radio"
              name={name}
              checked={value === false}
              onChange={() => handleChange(false)}
              disabled={disabled}
              className={cn(
                "h-4 w-4 border-gray-300 bg-gray-100 text-blue-600 focus:ring-blue-500",
                error && "border-red-500 focus:ring-red-500",
                disabled && "cursor-not-allowed opacity-50",
              )}
            />
            <span className="font-medium text-gray-700 text-sm dark:text-gray-300">
              {falseLabel}
            </span>
          </label>
        </div>

        {helpText && !error && (
          <p className="text-gray-500 text-sm dark:text-gray-400">{helpText}</p>
        )}
        {error && (
          <p className="text-red-600 text-sm dark:text-red-400">
            {error?.errors[0]?.message || "Valeur invalide"}
          </p>
        )}
      </div>
    );
  }

  if (variant === "toggle") {
    return (
      <div className={cn("space-y-2", className)}>
        <Label htmlFor={name}>
          {label}
          {required && <span className="ml-1 text-red-500">*</span>}
        </Label>

        <div className="flex items-center space-x-3">
          <button
            type="button"
            onClick={() => handleChange(!value)}
            disabled={disabled}
            className={cn(
              "relative inline-flex h-6 w-11 items-center rounded-full transition-colors",
              "focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2",
              value ? "bg-blue-600" : "bg-gray-200 dark:bg-gray-700",
              disabled && "cursor-not-allowed opacity-50",
            )}
          >
            <span
              className={cn(
                "inline-block h-4 w-4 transform rounded-full bg-white transition-transform",
                value ? "translate-x-6" : "translate-x-1",
              )}
            />
          </button>

          <span className="font-medium text-gray-700 text-sm dark:text-gray-300">
            {value ? trueLabel : falseLabel}
          </span>
        </div>

        {helpText && !error && (
          <p className="text-gray-500 text-sm dark:text-gray-400">{helpText}</p>
        )}
        {error && (
          <p className="text-red-600 text-sm dark:text-red-400">
            {error?.errors[0]?.message || "Valeur invalide"}
          </p>
        )}
      </div>
    );
  }

  // Variant 'checkbox' par défaut
  return (
    <div className={cn("space-y-2", className)}>
      <div className="flex items-center space-x-2">
        <input
          id={name}
          name={name}
          type="checkbox"
          checked={value}
          onChange={(e) => handleChange(e.target.checked)}
          disabled={disabled}
          className={cn(
            "h-4 w-4 rounded border-gray-300 bg-gray-100 text-blue-600 focus:ring-blue-500",
            "dark:border-gray-600 dark:bg-gray-700",
            error && "border-red-500 focus:ring-red-500",
            disabled && "cursor-not-allowed opacity-50",
          )}
        />
        <Label htmlFor={name} className="font-medium text-gray-700 text-sm dark:text-gray-300">
          {label}
          {required && <span className="ml-1 text-red-500">*</span>}
        </Label>
      </div>

      {helpText && !error && (
        <p className="ml-6 text-gray-500 text-sm dark:text-gray-400">{helpText}</p>
      )}
      {error && (
        <p className="ml-6 text-red-600 text-sm dark:text-red-400">
          {error?.errors[0]?.message || "Valeur invalide"}
        </p>
      )}
    </div>
  );
};
