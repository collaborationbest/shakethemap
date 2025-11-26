// components/forms/fields/TextField.tsx

"use client";

import type { z } from "zod";
import { Label } from "@/components/ui/label";
import { InputAddress } from "@/features/address/components/InputAddress";
import { cn } from "@/lib/utils";

interface TextAddressFieldProps {
  name: string;
  label: string;
  type?: string;
  value: string;
  error: z.ZodError | null;
  required?: boolean;
  placeholder?: string;
  onChange: (value: string) => void;
  className?: string;
}

export const TextAddressField = (props: TextAddressFieldProps) => {
  const {
    name,
    label,
    value,
    error,
    required = false,
    placeholder = "",
    onChange,
    className,
  } = props;

  return (
    <div className={cn("space-y-2", className)}>
      <Label htmlFor={name}>
        {label}
        {required && <span className="ml-1 text-red-500">*</span>}
      </Label>
      <InputAddress value={value} onChange={(v) => onChange(v)} placeholder={placeholder} />
      {error && (
        <p className="text-red-600 text-sm dark:text-red-400">
          {error?.errors?.length > 0 ? error?.errors[0].message : "Valeur invalide"}
        </p>
      )}
    </div>
  );
};
