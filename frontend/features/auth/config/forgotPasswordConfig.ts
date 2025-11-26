import { forgotPasswordSchema } from "@/features/auth/validation/forgot-password-schema";
import { FormLayoutType } from "@/types/forms/FormLayoutType";
import { FormMaxWidth } from "@/types/forms/FormMaxWidth";

export const forgotPasswordConfig = {
  id: "forgot-password",
  layout: FormLayoutType.VERTICAL,
  maxWidth: FormMaxWidth.MD,
  translation: "forgotPassword",
  validation: forgotPasswordSchema,
  allowStepSkip: false,
  showStepNavigation: false,
};
