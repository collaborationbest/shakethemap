// components/forms/wrappers/FormProvider.tsx
"use client";

import type React from "react";
import { createContext, useContext, useReducer } from "react";
import type { FormAction } from "@/types/forms/FormAction";
import type { FormConfig } from "@/types/forms/FormConfig";
import type { FormState } from "@/types/forms/FormState";

// Définition explicite du type du contexte
interface FormContextType {
  state: FormState;
  dispatch: React.Dispatch<FormAction>;
  config: FormConfig;
}

const FormContext = createContext<FormContextType | undefined>(undefined);

// Reducer avec typage fort
const formReducer = (state: FormState, action: FormAction): FormState => {
  switch (action.type) {
    case "SET_FIELD_VALUE":
      return {
        ...state,
        values: {
          ...state.values,
          [action.payload.field]: action.payload.value,
        },
        touched: {
          ...state.touched,
          [action.payload.field]: true,
        },
      };

    case "SET_FIELD_ERROR":
      return {
        ...state,
        errors: {
          ...state.errors,
          [action.payload.field]: action.payload.error,
        },
      };

    case "SET_STEP":
      return {
        ...state,
        currentStep: action.payload,
      };

    case "SET_SUBMITTING":
      return {
        ...state,
        isSubmitting: action.payload,
      };

    case "RESET_FORM":
      return {
        values: action.payload?.values || {},
        errors: {},
        touched: {},
        currentStep: 0,
        isSubmitting: false,
      };

    default:
      return state;
  }
};

const initialState: FormState = {
  values: {},
  errors: {},
  touched: {},
  currentStep: 0,
  isSubmitting: false,
};

export const FormProvider = ({
  children,
  config,
  initialValues,
}: {
  children: React.ReactNode;
  config: FormConfig;
  initialValues?: Record<string, any>;
}) => {
  // Merge initialValues with initialState
  const mergedInitialState: FormState = {
    ...initialState,
    values: initialValues || {},
  };

  const [state, dispatch] = useReducer(formReducer, mergedInitialState);

  return (
    <FormContext.Provider value={{ state, dispatch, config }}>{children}</FormContext.Provider>
  );
};

export const useFormContext = (): FormContextType => {
  const context = useContext(FormContext);
  if (context === undefined) {
    throw new Error("useFormContext must be used within a FormProvider");
  }
  return context;
};
