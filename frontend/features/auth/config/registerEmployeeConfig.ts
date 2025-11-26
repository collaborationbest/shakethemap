import { registerEmployeeSchema } from "@/features/auth/validation/register-employee-schema";
import { FormLayoutType } from "@/types/forms/FormLayoutType";
import { FormMaxWidth } from "@/types/forms/FormMaxWidth";

export const registerEmployeeConfig = {
  id: "register-employee",
  layout: FormLayoutType.VERTICAL,
  maxWidth: FormMaxWidth["2XL"],
  translation: "register.employee",
  validation: registerEmployeeSchema,
  allowStepSkip: false,
  showStepNavigation: false,
};
