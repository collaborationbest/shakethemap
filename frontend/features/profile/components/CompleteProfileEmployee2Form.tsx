// features/offer/components/CompleteProfileEmployee2Form.tsx
"use client";

import { completeProfileEmployee2Config } from "@/features/profile/config/completeProfileEmployee2Config";
import {
  Step1CompleteProfileEmployee2,
  Step2CompleteProfileEmployee2,
  Step3CompleteProfileEmployee2,
  StepCompleteProfileEmployee2Recap,
} from "./steps/completeProfileEmployee2";

export const CompleteProfileEmployee2Form = ({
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
        <Step1CompleteProfileEmployee2
          values={values}
          errors={errors}
          onChange={setFieldValue}
          t={t}
        />
      )}
      {currentStep === 1 && (
        <Step2CompleteProfileEmployee2
          values={values}
          errors={errors}
          onChange={setFieldValue}
          t={t}
        />
      )}
      {currentStep === 2 && (
        <Step3CompleteProfileEmployee2
          values={values}
          errors={errors}
          onChange={setFieldValue}
          t={t}
        />
      )}
      {currentStep === 3 && (
        <StepCompleteProfileEmployee2Recap
          values={values}
          steps={completeProfileEmployee2Config.steps}
          onEditStep={() => {}}
          t={t}
        />
      )}
    </div>
  );
};
