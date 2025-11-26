// features/offer/components/CreateOfferForm.tsx
"use client";

import {
  StepCreateOffer1,
  StepCreateOffer2,
  StepCreateOffer3,
  StepCreateOffer4,
  StepCreateOffer5,
  StepCreateOffer6,
  StepCreateOfferRecap,
} from "@/features/offer/components/steps/createOffer";
import { createOfferConfig } from "@/features/offer/config/createOfferConfig";

export const CreateOfferForm = ({
  currentStep,
  values,
  errors,
  setFieldValue,
  t,
}: {
  currentStep: number;
  values: any;
  errors: any;
  setFieldValue: (field: string, value: any) => void;
  t: (key: string) => string;
}) => {
  return (
    <div className="space-y-6">
      {currentStep === 0 && (
        <StepCreateOffer1 values={values} errors={errors} onChange={setFieldValue} t={t} />
      )}
      {currentStep === 1 && (
        <StepCreateOffer2 values={values} errors={errors} onChange={setFieldValue} t={t} />
      )}
      {currentStep === 2 && (
        <StepCreateOffer3 values={values} errors={errors} onChange={setFieldValue} t={t} />
      )}
      {currentStep === 3 && (
        <StepCreateOffer4 values={values} errors={errors} onChange={setFieldValue} t={t} />
      )}
      {currentStep === 4 && (
        <StepCreateOffer5 values={values} errors={errors} onChange={setFieldValue} t={t} />
      )}
      {currentStep === 5 && (
        <StepCreateOffer6 values={values} errors={errors} onChange={setFieldValue} t={t} />
      )}
      {currentStep === 6 && (
        <StepCreateOfferRecap
          values={values}
          steps={createOfferConfig.steps}
          onEditStep={() => {}}
          t={t}
        />
      )}
    </div>
  );
};
