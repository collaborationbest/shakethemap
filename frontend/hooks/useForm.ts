// hooks/useForm.ts
import { useCallback } from "react";
import { useFormContext } from "@/contexts/FormContext";
import { validateField, validateForm } from "@/lib/validation/validators";

export const useForm = () => {
  const { state, dispatch, config } = useFormContext();

  // SETTERS - Réutilisables pour tous les formulaires
  const setFieldValue = useCallback(
    (field: string, value: any) => {
      dispatch({ type: "SET_FIELD_VALUE", payload: { field, value } });

      // Validation en temps réel si le champ a été touché
      if (state.touched[field]) {
        const error = validateField(field, value, config.validation);
        dispatch({ type: "SET_FIELD_ERROR", payload: { field, error: error } });
      }
    },
    [dispatch, state.touched, config.validation],
  );

  const setFieldTouched = useCallback(
    (field: string) => {
      if (!state.touched[field]) {
        dispatch({
          type: "SET_FIELD_VALUE",
          payload: { field, value: state.values[field] },
        });

        // Validation au blur
        const error = validateField(field, state.values[field], config.validation);
        dispatch({ type: "SET_FIELD_ERROR", payload: { field, error: error } });
      }
    },
    [dispatch, state.values, state.touched, config.validation],
  );

  // NAVIGATION - Réutilisable pour les formulaires multi-étapes
  const goToStep = useCallback(
    (step: number) => {
      if (step >= 0 && step < (config.steps?.length || 1)) {
        dispatch({ type: "SET_STEP", payload: step });
      }
    },
    [dispatch, config.steps],
  );

  const nextStep = useCallback(() => {
    goToStep(state.currentStep + 1);
  }, [goToStep, state.currentStep]);

  const prevStep = useCallback(() => {
    goToStep(state.currentStep - 1);
  }, [goToStep, state.currentStep]);

  const submitForm = useCallback(
    async (overrideOnSubmit?: (values: Record<string, unknown>) => Promise<void> | void) => {
      console.log("submitForm", state.values);

      dispatch({ type: "SET_SUBMITTING", payload: true });
      try {
        const errors = validateForm(state.values, config.validation);
        console.log("errors", errors);
        if (errors === true) {
          console.log(overrideOnSubmit);

          const handler = overrideOnSubmit ?? config.onSubmit;
          if (handler) {
            console.log("handler", handler);
            await handler(state.values);
          }
        } else {
          Object.entries(errors).forEach(([field, error]) => {
            dispatch({ type: "SET_FIELD_ERROR", payload: { field, error } });
          });
        }
      } finally {
        dispatch({ type: "SET_SUBMITTING", payload: false });
      }
    },
    [dispatch, state.values, config],
  );

  const resetForm = useCallback(
    (newValues?: Record<string, any>) => {
      dispatch({ type: "RESET_FORM", payload: { values: newValues || {} } });
    },
    [dispatch],
  );

  // Retourne les mêmes méthodes pour TOUS les formulaires
  return {
    // State
    values: state.values,
    errors: state.errors,
    touched: state.touched,
    currentStep: state.currentStep,
    isSubmitting: state.isSubmitting,

    // Setters
    setFieldValue,
    setFieldTouched,

    // Navigation
    goToStep,
    nextStep,
    prevStep,

    // Actions
    submitForm,
    resetForm,

    // Helpers
    isValid: Object.keys(state.errors).length === 0,
  };
};
