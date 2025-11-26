// components/forms/fields/MultiChoiceField.tsx
"use client";

import type { z } from "zod";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";

interface OptionItem {
  value: string;
  label: string;
}

interface MultiChoiceFieldProps {
  name: string;
  label: string;
  value: string[];
  options: OptionItem[];
  onChange: (values: string[]) => void;
  error: z.ZodError | null;
  required?: boolean;
  helpText?: string;
  className?: string;
  columns?: 1 | 2 | 3;
}

export const MultiChoiceField = (props: MultiChoiceFieldProps) => {
  const {
    name,
    label,
    value,
    options,
    onChange,
    error,
    required = false,
    helpText,
    className,
    columns = 2,
  } = props;

  const toggleValue = (optionValue: string) => {
    const isSelected = value?.includes(optionValue);
    const next = isSelected
      ? (value || []).filter((v) => v !== optionValue)
      : [...(value || []), optionValue];
    onChange(next);
  };

  const gridCols =
    columns === 3 ? "md:grid-cols-3" : columns === 1 ? "md:grid-cols-1" : "md:grid-cols-2";

  return (
    <div className={cn("space-y-2", className)}>
      <label htmlFor={name} className="block font-medium text-gray-700 text-sm dark:text-gray-300">
        {label}
        {required && <span className="ml-1 text-red-500">*</span>}
      </label>
      {helpText && <p className="text-gray-600 text-sm dark:text-gray-400">{helpText}</p>}
      <div className={cn("grid grid-cols-1 gap-3", gridCols)}>
        {options.map((opt) => {
          const id = `${name}-${opt.value}`;
          const checked = (value || []).includes(opt.value);
          return (
            <div
              key={opt.value}
              className="flex items-center space-x-3 rounded-lg border p-3 hover:bg-gray-50 dark:hover:bg-gray-800"
            >
              <Checkbox id={id} checked={checked} onCheckedChange={() => toggleValue(opt.value)} />
              <label htmlFor={id} className="texte-normal flex-1 cursor-pointer">
                {opt.label}
              </label>
            </div>
          );
        })}
      </div>
      {error && (
        <p className="text-red-600 text-sm dark:text-red-400">
          {error?.errors?.length ? error.errors[0].message : "Valeur invalide"}
        </p>
      )}
    </div>
  );
};
