"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { SingleStepLayout } from "@/components/forms/layouts/SingleStepLayout";
import { FormProvider } from "@/contexts/FormContext";
import CompleteProfileEmployeeForm from "@/features/profile/components/CompleteProfileEmployeeForm";
import { completeProfileEmployeeConfig } from "@/features/profile/config/completeProfileEmployeeConfig";
import { useProfile } from "@/features/profile/hooks/useProfile";
import type { Profile } from "@/features/profile/types/profile";

export default function Page() {
  // get params from url
  const t = useTranslations(completeProfileEmployeeConfig.translation);
  return (
    <FormProvider config={completeProfileEmployeeConfig}>
      <CompleteProfileEmployeeFormWrapper t={t} />
    </FormProvider>
  );
}

const CompleteProfileEmployeeFormWrapper = ({ t }: { t: (key: string) => string }) => {
  const { updateProfile } = useProfile();
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect");

  const handleSubmit = async (values: Record<string, unknown>) => {
    await updateProfile(values as unknown as Profile);

    // Check if progress parameter is true to determine redirect destination
    if (redirect) {
      router.push(`/complete-profile-2?redirect=${redirect}`);
    } else {
      router.push("/dashboard");
    }
  };

  return (
    <SingleStepLayout config={completeProfileEmployeeConfig} t={t} onSubmit={handleSubmit}>
      {(stepProps) => (
        <CompleteProfileEmployeeForm
          values={stepProps.values}
          errors={stepProps.errors}
          setFieldValue={stepProps.setFieldValue}
          isSubmitting={stepProps.isSubmitting}
          t={t}
        />
      )}
    </SingleStepLayout>
  );
};
