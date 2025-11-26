// components/forms/fields/TextField.tsx

"use client";

import type { z } from "zod";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface TextFieldProps {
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

export const TextField = (props: TextFieldProps) => {
  const {
    name,
    label,
    type = "text",
    value,
    error,
    required = false,
    placeholder = "",
    onChange,
    className,
  } = props;

  return (
    <div className={cn("space-y-2", className)}>
      <Label className="text-no-wrap" htmlFor={name}>
        {label}
        {required && <span className="ml-1 text-red-500">*</span>}
      </Label>
      <Input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        placeholder={placeholder}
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
