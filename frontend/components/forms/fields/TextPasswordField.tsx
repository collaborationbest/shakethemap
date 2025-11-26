// components/forms/fields/TextPasswordField.tsx

"use client";

import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import type { z } from "zod";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface TextPasswordFieldProps {
  name: string;
  label: string;
  value: string;
  error: z.ZodError | null;
  required?: boolean;
  placeholder?: string;
  onChange: (value: string) => void;
  className?: string;
}

export const TextPasswordField = (props: TextPasswordFieldProps) => {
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

  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  return (
    <div className={cn("space-y-2", className)}>
      <Label htmlFor={name}>
        {label}
        {required && <span className="ml-1 text-red-500">*</span>}
      </Label>
      <div className="relative">
        <Input
          id={name}
          name={name}
          type={isPasswordVisible ? "text" : "password"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required={required}
          placeholder={placeholder}
          className={cn(error && "border-red-500 focus-visible:ring-red-500")}
        />
        <button
          type="button"
          onClick={() => setIsPasswordVisible(!isPasswordVisible)}
          className="-translate-y-1/2 absolute top-1/2 right-3 text-gray-500 hover:text-gray-700"
          aria-label={isPasswordVisible ? "Hide password" : "Show password"}
          suppressHydrationWarning
        >
          {isPasswordVisible ? <EyeOff size={20} /> : <Eye size={20} />}
        </button>
      </div>
      {error && (
        <p className="text-red-600 text-sm dark:text-red-400">
          {error?.errors?.length > 0 ? error?.errors[0].message : "Valeur invalide"}
        </p>
      )}
    </div>
  );
};
