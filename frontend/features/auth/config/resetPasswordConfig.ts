import { resetPasswordSchema } from "@/features/auth/validation/reset-password-schema";
import { FormLayoutType } from "@/types/forms/FormLayoutType";
import { FormMaxWidth } from "@/types/forms/FormMaxWidth";

export const resetPasswordConfig = {
  id: "reset-password",
  layout: FormLayoutType.VERTICAL,
  maxWidth: FormMaxWidth.MD,
  translation: "resetPassword",
  validation: resetPasswordSchema,
  allowStepSkip: false,
  showStepNavigation: false,
};
