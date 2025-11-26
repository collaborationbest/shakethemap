import type { ValidationRule } from "./ValidationRule";

export interface FormField {
  name: string;
  type: "text" | "email" | "password" | "number" | "select" | "textarea" | "date" | "checkbox";
  label: string;
  required?: boolean;
  placeholder?: string;
  options?: { value: string; label: string }[];
  validation?: ValidationRule;
  helpText?: string;
}
