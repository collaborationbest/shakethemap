// components/forms/layouts/MultiStepLayout.tsx
"use client";

import { useTranslations } from "next-intl";
import React, { useCallback, useState } from "react";
import type { z } from "zod";
import { ArrowLeftIcon, ArrowRightIcon, CheckIcon } from "@/components/icons";
import { LoadingSpinner } from "@/components/ui/loadingSpinner";
import { useForm } from "@/hooks/useForm";
import { validateStep } from "@/lib/validation/validators";
import type { FormConfig } from "@/types/forms";
import { FormLayout } from "./FormLayout";

interface MultiStepLayoutProps {
  children: (stepProps: MultiStepProps) => React.ReactNode;
  config: FormConfig;
  initialStep?: number;
  onSubmit?: (values: Record<string, unknown>) => void;
}

interface MultiStepProps {
  currentStep: number;
  values: Record<string, any>;
  errors: Record<string, z.ZodError<any> | null>;
  touched: Record<string, boolean>;
  isSubmitting: boolean;
  goToStep: (step: number) => void;
  nextStep: () => void;
  t: (key: string) => string;
  prevStep: () => void;
  canGoNext: boolean;
  canGoPrev: boolean;
  setFieldValue: (field: string, value: any) => void;
  setFieldTouched: (field: string) => void;
  validateCurrentStep: () => boolean;
  onSubmit?: (values: Record<string, unknown>) => Promise<void> | void;
}

export const MultiStepLayout = (props: MultiStepLayoutProps) => {
  const { children, config, initialStep = 0, onSubmit } = props;
  const [currentStep, setCurrentStep] = useState(initialStep);
  const t = useTranslations(config.translation);

  // Récupération des méthodes du formulaire
  const { values, errors, touched, isSubmitting, setFieldValue, setFieldTouched, submitForm } =
    useForm();

  // Validation de l'étape courante
  const validateCurrentStep = useCallback(() => {
    if (!config.steps || !config.validation) return true;
    const stepFields = config.steps[currentStep]?.fields || [];
    return validateStep(stepFields, values, config.validation);
  }, [currentStep, values, config.steps, config.validation]);

  // Navigation entre étapes
  const canGoNext = validateCurrentStep();
  const canGoPrev = currentStep > 0;
  const isLastStep =
    !config.steps || (config.steps?.length && currentStep === config.steps?.length - 1);

  const goToStep = useCallback(
    (step: number) => {
      if (step >= 0 && step < (config.steps?.length || 1)) {
        // Validation : ne peut aller que vers les étapes précédentes ou si skip autorisé
        const canAccessStep = step <= currentStep || config.allowStepSkip;

        if (canAccessStep) {
          setCurrentStep(step);
        }
      }
    },
    [currentStep, config.steps, config.allowStepSkip],
  );

  const nextStep = useCallback(() => {
    if (canGoNext && currentStep < (config.steps?.length || 1 - 1 || 0)) {
      setCurrentStep((prev) => prev + 1);
    }
  }, [canGoNext, currentStep, config.steps]);

  const prevStep = useCallback(() => {
    if (canGoPrev) {
      setCurrentStep((prev) => prev - 1);
    }
  }, [canGoPrev]);

  // Soumission du formulaire
  const handleSubmit = async () => {
    if (isLastStep && canGoNext) {
      await submitForm(onSubmit);
    }
  };

  // Props passées aux enfants
  const stepProps: MultiStepProps = {
    currentStep,
    values,
    errors,
    touched,
    isSubmitting,
    t,
    goToStep,
    nextStep,
    prevStep,
    canGoNext,
    canGoPrev,
    setFieldValue,
    setFieldTouched,
    validateCurrentStep,
  };

  return (
    <FormLayout config={config} t={t}>
      {/* Progress Steps */}
      {config.steps && config.steps.length > 1 && (
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {config.steps.map((step, index) => (
              <React.Fragment key={step.id}>
                <StepIndicator
                  step={step}
                  index={index}
                  currentStep={currentStep}
                  onStepChange={goToStep}
                />
                {index < (config.steps?.length || 0) - 1 && (
                  <div
                    className={`mx-1 h-1 flex-1 sm:mx-4 ${
                      index < currentStep ? "bg-blue-600" : "bg-gray-300"
                    }`}
                  />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      )}
      {/* Contenu des étapes fourni par l'utilisateur */}
      <div className="h-[50vh] min-h-[200px] overflow-y-auto">{children(stepProps)}</div>

      {/* Navigation automatique */}
      <div className="mt-8 flex items-center justify-between border-gray-200 border-t pt-8 dark:border-gray-700">
        {/* Bouton Précédent */}
        <button
          type="button"
          onClick={prevStep}
          disabled={!canGoPrev}
          className={`flex items-center gap-1 rounded-lg px-3 py-2 font-medium text-sm transition-all duration-200 sm:gap-2 sm:px-6 sm:py-3 sm:text-base ${
            canGoPrev
              ? "border border-gray-300 text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"
              : "cursor-not-allowed border border-gray-200 text-gray-400 dark:border-gray-700 dark:text-gray-600"
          }
          `}
        >
          <ArrowLeftIcon className="h-4 w-4" />
          <span className="hidden sm:inline">{t("previous")}</span>
        </button>

        {/* Indicateur de progression */}
        <div className="hidden text-gray-500 text-sm sm:block dark:text-gray-400">
          {t("step")} {currentStep + 1} {t("of")} {config.steps?.length || 1}
        </div>

        {/* Bouton Suivant/Soumettre */}
        {isLastStep ? (
          <button
            type="button"
            onClick={handleSubmit}
            disabled={!canGoNext || isSubmitting}
            className={`flex items-center gap-1 rounded-lg px-3 py-2 font-medium text-sm transition-all duration-200 sm:gap-2 sm:px-6 sm:py-3 sm:text-base ${
              !canGoNext || isSubmitting
                ? "cursor-not-allowed bg-gray-300 text-gray-500 dark:bg-gray-700"
                : "bg-green-600 text-white hover:bg-green-700"
            }
            `}
          >
            {isSubmitting ? (
              <>
                <LoadingSpinner className="h-4 w-4" />
                <span className="hidden sm:inline">{t("submitting")}</span>
              </>
            ) : (
              <>
                <CheckIcon className="h-4 w-4" />
                <span className="hidden sm:inline">{t("submit")}</span>
              </>
            )}
          </button>
        ) : (
          <button
            type="button"
            onClick={nextStep}
            disabled={!canGoNext}
            className={`flex items-center gap-1 rounded-lg px-3 py-2 font-medium text-sm transition-all duration-200 sm:gap-2 sm:px-6 sm:py-3 sm:text-base ${
              !canGoNext
                ? "cursor-not-allowed bg-gray-300 text-gray-500 dark:bg-gray-700"
                : "bg-blue-600 text-white hover:bg-blue-700"
            }
            `}
          >
            <span className="hidden sm:inline">{t("next")}</span>
            <ArrowRightIcon className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Navigation rapide (optionnelle) */}
      {config.showStepNavigation && (
        <div className="mt-6 border-gray-200 border-t pt-6 dark:border-gray-700">
          <div className="flex flex-wrap justify-center gap-2">
            {config.steps?.map((step: any, index: number) => (
              <button
                key={step.id}
                type="button"
                onClick={() => goToStep(index)}
                disabled={index > currentStep && !config.allowStepSkip}
                className={`rounded-full px-3 py-1 text-sm transition-all duration-200 ${
                  index === currentStep
                    ? "bg-blue-600 text-white"
                    : index < currentStep
                      ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                      : "bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400"
                }
                  ${
                    index <= currentStep || config.allowStepSkip
                      ? "cursor-pointer hover:scale-105"
                      : "cursor-not-allowed"
                  }
                `}
              >
                {index + 1}. {step.title}
              </button>
            ))}
          </div>
        </div>
      )}
    </FormLayout>
  );
};

const StepIndicator = ({
  step,
  index,
  currentStep,
  onStepChange,
}: {
  step: any;
  index: number;
  currentStep: number;
  onStepChange?: (step: number) => void;
}) => {
  const isCompleted = index < currentStep;
  const isCurrent = index === currentStep;
  const isClickable = isCompleted || step.completed;

  return (
    <button
      type="button"
      onClick={() => isClickable && onStepChange?.(index)}
      disabled={!isClickable}
      className="group flex flex-col items-center"
    >
      <div
        className={`flex h-8 w-8 items-center justify-center rounded-full font-medium text-xs transition-all duration-200 sm:h-10 sm:w-10 sm:text-sm ${
          isCompleted
            ? "bg-blue-600 text-white"
            : isCurrent
              ? "border-2 border-blue-600 bg-blue-100 text-blue-600"
              : "border-2 border-gray-300 bg-gray-100 text-gray-400"
        }
          ${isClickable ? "cursor-pointer group-hover:scale-110" : "cursor-default"}
        `}
      >
        {isCompleted ? <CheckIcon className="h-4 w-4 sm:h-5 sm:w-5" /> : <span>{index + 1}</span>}
      </div>
      <span
        className={`mt-2 hidden font-medium text-sm sm:block ${
          isCompleted || isCurrent ? "text-blue-600" : "text-gray-500"
        }
        `}
      >
        {step.title}
      </span>
    </button>
  );
};
