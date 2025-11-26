import { loginSchema } from "@/features/auth/validation/login-schema";
import { FormLayoutType } from "@/types/forms/FormLayoutType";
import { FormMaxWidth } from "@/types/forms/FormMaxWidth";

export const loginConfig = {
  id: "login",
  layout: FormLayoutType.VERTICAL,
  maxWidth: FormMaxWidth.MD,
  translation: "login",
  validation: loginSchema,
  allowStepSkip: false,
  showStepNavigation: false,
};
