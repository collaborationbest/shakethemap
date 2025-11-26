// components/forms/steps/StepCompleteProfileEmployee2Recap.tsx
"use client";

interface StepCompleteProfileEmployee2RecapProps {
  values: Record<string, any>;
  steps: any[];
  onEditStep: (stepIndex: number) => void;
  t: (key: string) => string;
}

export const StepCompleteProfileEmployee2Recap = (
  props: StepCompleteProfileEmployee2RecapProps,
) => {
  const { values, steps, t } = props;
  // Group values by step
  const getStepFields = (stepIndex: number) => {
    const step = steps[stepIndex];
    if (!step || step.isRecap) return {};

    const stepData: Record<string, any> = {};
    step.fields?.forEach((field: string) => {
      if (values[field] !== undefined && values[field] !== "") {
        stepData[field] = values[field];
      }
    });
    return stepData;
  };

  const getOptionLabel = (field: string, value: string) => {
    const optionKey = `${field}.options.${value}`;
    try {
      const translation = t(optionKey);
      return translation.includes(optionKey) ? value : translation;
    } catch (_error) {
      return value;
    }
  };

  // Format field value for display
  const formatValue = (field: string, value: any): string => {
    if (value === undefined || value === null || value === "") return "Non renseigné";
    if (Array.isArray(value)) return value.join(", ");
    if (typeof value === "boolean") return value ? "Oui" : "Non";
    if (typeof value === "number") return value.toString();
    return getOptionLabel(field, value);
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="font-bold text-2xl text-gray-900 dark:text-white">{t("recap.title")}</h2>
        <p className="mt-2 text-gray-600 dark:text-gray-400">{t("recap.description")}</p>
      </div>

      <div className="space-y-6">
        {steps
          .filter((step) => !step.isRecap) // Exclure l'étape récap elle-même
          .map((step, stepIndex) => {
            const stepData = getStepFields(stepIndex);
            const hasData = Object.keys(stepData).length > 0;

            return (
              <div key={step.id} className="rounded-lg border border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between rounded-t-lg bg-gray-50 p-4 dark:bg-gray-800">
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">
                      {t(`${step.id}.title`)}
                    </h3>
                    <p className="text-gray-600 text-sm dark:text-gray-400">
                      {t(`${step.id}.description`)}
                    </p>
                  </div>
                </div>

                {hasData ? (
                  <div className="space-y-3 p-4">
                    {Object.entries(stepData).map(([field, value]) => (
                      <div key={field} className="flex justify-between">
                        <span className="font-medium text-gray-700 dark:text-gray-300">
                          {t(`${field}.label`)}
                        </span>
                        <span className="text-gray-900 dark:text-white">
                          {formatValue(field, value)}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-4 text-center text-gray-500 dark:text-gray-400">
                    {t("recap.noData")}
                  </div>
                )}
              </div>
            );
          })}
      </div>

      {/* Validation summary */}
      <div className="rounded-lg border border-green-200 bg-green-50 p-4 dark:border-green-800 dark:bg-green-900/20">
        <div className="flex items-center">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor">
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <div className="ml-3">
            <h3 className="font-medium text-green-800 text-sm dark:text-green-200">
              {t("recap.formComplete")}
            </h3>
            <p className="mt-1 text-green-700 text-sm dark:text-green-300">
              {t("recap.formCompleteDescription")}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
