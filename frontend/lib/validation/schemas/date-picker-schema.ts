import { z } from "zod";

// Date picker validation schema
export const datePickerSchema = z.object({
  date: z
    .string()
    .min(1, "Date is required")
    .refine((date) => {
      const parsedDate = new Date(date);
      return !Number.isNaN(parsedDate.getTime());
    }, "Invalid date format")
    .refine((date) => {
      const parsedDate = new Date(date);
      const today = new Date();
      return parsedDate <= today;
    }, "Date cannot be in the future")
    .refine((date) => {
      const parsedDate = new Date(date);
      const minDate = new Date(1900, 0, 1);
      return parsedDate >= minDate;
    }, "Date cannot be before 1900"),
});

// Birth date specific validation
export const birthDateSchema = z.object({
  birthDate: z
    .string()
    .min(1, "Birth date is required")
    .refine((date) => {
      const parsedDate = new Date(date);
      return !Number.isNaN(parsedDate.getTime());
    }, "Invalid birth date format")
    .refine((date) => {
      const birthDate = new Date(date);
      const today = new Date();
      const age = today.getFullYear() - birthDate.getFullYear();
      const monthDiff = today.getMonth() - birthDate.getMonth();
      const dayDiff = today.getDate() - birthDate.getDate();

      // Calculate exact age
      const exactAge = age - (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0) ? 1 : 0);

      return exactAge >= 16;
    }, "You must be at least 16 years old")
    .refine((date) => {
      const birthDate = new Date(date);
      const today = new Date();
      const age = today.getFullYear() - birthDate.getFullYear();
      const monthDiff = today.getMonth() - birthDate.getMonth();
      const dayDiff = today.getDate() - birthDate.getDate();

      // Calculate exact age
      const exactAge = age - (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0) ? 1 : 0);

      return exactAge <= 100;
    }, "Please verify the birth date"),
});

// Generic date validation with custom min/max
export const createDateValidation = (minDate?: Date, maxDate?: Date) => {
  return z
    .string()
    .min(1, "Date is required")
    .refine((date) => {
      const parsedDate = new Date(date);
      return !Number.isNaN(parsedDate.getTime());
    }, "Invalid date format")
    .refine(
      (date) => {
        if (!minDate) return true;
        const parsedDate = new Date(date);
        return parsedDate >= minDate;
      },
      `Date must be after ${minDate?.toLocaleDateString() || "minimum date"}`,
    )
    .refine(
      (date) => {
        if (!maxDate) return true;
        const parsedDate = new Date(date);
        return parsedDate <= maxDate;
      },
      `Date must be before ${maxDate?.toLocaleDateString() || "maximum date"}`,
    );
};

// Export types
export type DatePickerFormData = z.infer<typeof datePickerSchema>;
export type BirthDateFormData = z.infer<typeof birthDateSchema>;
