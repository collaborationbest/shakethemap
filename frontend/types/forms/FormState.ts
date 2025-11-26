import type { z } from "zod";

export interface FormState {
  values: Record<string, any>;
  errors: Record<string, z.ZodError<any> | null>;
  touched: Record<string, boolean>;
  currentStep: number;
  isSubmitting: boolean;
}
