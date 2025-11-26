import { registerProSchema } from "@/features/auth/validation/register-pro-schema";
import { FormLayoutType } from "@/types/forms/FormLayoutType";
import { FormMaxWidth } from "@/types/forms/FormMaxWidth";

export const registerProConfig = {
  id: "register-employee",
  layout: FormLayoutType.VERTICAL,
  maxWidth: FormMaxWidth.MD,
  translation: "register.pro",
  validation: registerProSchema,
  allowStepSkip: false,
  showStepNavigation: false,
};
