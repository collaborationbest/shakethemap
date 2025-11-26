import type { ZodError } from "zod";

export type FormAction =
  | { type: "SET_FIELD_VALUE"; payload: { field: string; value: any } }
  | { type: "SET_FIELD_ERROR"; payload: { field: string; error: ZodError | null } }
  | { type: "SET_STEP"; payload: number }
  | { type: "SET_SUBMITTING"; payload: boolean }
  | { type: "RESET_FORM"; payload?: { values?: Record<string, any> } };
