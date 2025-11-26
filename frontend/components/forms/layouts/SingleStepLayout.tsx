import { CheckIcon } from "@/components/icons";
import { LoadingSpinner } from "@/components/ui/loadingSpinner";
import { useForm } from "@/hooks/useForm";
import type { FormConfig } from "@/types/forms/FormConfig";
import { FormLayout } from "./FormLayout";

interface SingleStepProps {
  values: any;
  errors: any;
  setFieldValue: (field: string, value: any) => void;
  isSubmitting: boolean;
}

interface SingleStepLayoutProps {
  children: (stepProps: SingleStepProps) => React.ReactNode;
  config: FormConfig;
  t: (key: string) => string;
  onSubmit?: (values: Record<string, unknown>) => Promise<void> | void;
}

export const SingleStepLayout = ({ children, config, t, onSubmit }: SingleStepLayoutProps) => {
  const { values, errors, setFieldValue, submitForm, isSubmitting } = useForm();
  const stepProps: SingleStepProps = {
    values,
    errors,
    setFieldValue,
    isSubmitting,
  };
  return (
    <FormLayout config={config} t={t}>
      <div className="max-h-[50vh] flex-1 overflow-y-auto">{children(stepProps)}</div>

      <div className="mt-8 flex items-center justify-end border-gray-200 border-t pt-8 dark:border-gray-700">
        <button
          type="button"
          onClick={() => {
            console.log("submitForm called");
            submitForm(onSubmit);
          }}
          disabled={isSubmitting}
          className={`flex items-center gap-2 rounded-lg px-6 py-3 font-medium transition-all duration-200 ${
            isSubmitting
              ? "cursor-not-allowed bg-gray-300 text-gray-500 dark:bg-gray-700"
              : "bg-green-600 text-white hover:bg-green-700"
          }
                        `}
        >
          {isSubmitting ? (
            <>
              <LoadingSpinner className="h-4 w-4" />
              {t("submitting")}
            </>
          ) : (
            <>
              <CheckIcon className="h-4 w-4" />
              {t("submit")}
            </>
          )}
        </button>
      </div>
    </FormLayout>
  );
};
