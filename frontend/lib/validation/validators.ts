import { type ZodEffects, ZodError, type ZodIssue, type ZodObject, type ZodTypeAny } from "zod";

// lib/validation/validators.ts
// Unwrap ZodEffects to underlying ZodObject for pick/field validation
const unwrapToObjectSchema = (schema: ZodTypeAny | undefined | null): ZodObject<any> | null => {
  if (!schema) return null;
  let current: ZodTypeAny = schema as ZodTypeAny;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  while ((current as any)?._def?.typeName === "ZodEffects") {
    current = (current as unknown as ZodEffects<ZodTypeAny>).innerType();
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return (current as any)?._def?.typeName === "ZodObject" ? (current as ZodObject<any>) : null;
};

export const validateStep = (stepFields: any[], values: any, schema: any): boolean => {
  if (!schema || !stepFields.length) return true;
  try {
    // Crée un sous-schéma pour les champs de l'étape courante
    const fieldsToPick = stepFields.reduce(
      (acc, fieldName) => {
        acc[fieldName] = true;
        return acc;
      },
      {} as Record<string, true>,
    );
    const objectSchema = unwrapToObjectSchema(schema) || schema;
    const stepSchema = (objectSchema as ZodObject<any>).pick(fieldsToPick);
    stepSchema.parse(values);

    return true;
  } catch (_error) {
    return false;
  }
};

export const validateField = (field: string, value: any, schema: ZodTypeAny): ZodError | null => {
  if (!schema || !field) return null;

  try {
    const objectSchema = unwrapToObjectSchema(schema) || schema;
    const fieldSchema = (objectSchema as ZodObject<any>).pick({ [field]: true });
    fieldSchema.parse({ [field]: value });
    return null;
  } catch (error) {
    return error as ZodError;
  }
};

// Transforme un ZodError en un mapping { [field]: ZodError }
const mapZodErrorToFieldErrors = (error: ZodError): Record<string, ZodError> => {
  const issuesByField = error.issues.reduce((acc: Record<string, ZodIssue[]>, issue) => {
    const path =
      Array.isArray(issue.path) && issue.path.length > 0 ? String(issue.path[0]) : "_form";
    if (!acc[path]) acc[path] = [];
    acc[path].push(issue);
    return acc;
  }, {});

  const fieldErrors: Record<string, ZodError> = {};
  Object.entries(issuesByField).forEach(([field, issues]) => {
    fieldErrors[field] = new ZodError(issues);
  });
  return fieldErrors;
};

export const validateForm = (values: any, schema: any): Record<string, ZodError> | boolean => {
  if (!schema) return true;
  try {
    schema.parse(values);
    return true;
  } catch (error) {
    return mapZodErrorToFieldErrors(error as ZodError);
  }
};
