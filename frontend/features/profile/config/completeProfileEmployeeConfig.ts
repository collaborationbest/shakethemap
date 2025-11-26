import { completeProfileEmployeeSchema } from "@/features/profile/validation/complete-profile-employee-schema";
import { FormLayoutType } from "@/types/forms/FormLayoutType";
import { FormMaxWidth } from "@/types/forms/FormMaxWidth";

export const completeProfileEmployeeConfig = {
  id: "complete-profile-employee",
  layout: FormLayoutType.VERTICAL,
  maxWidth: FormMaxWidth["2XL"],
  translation: "completeProfileEmployee",
  validation: completeProfileEmployeeSchema,
  allowStepSkip: false,
  showStepNavigation: false,
};
