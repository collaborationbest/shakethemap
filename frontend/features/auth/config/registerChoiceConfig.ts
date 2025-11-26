import { FormLayoutType } from "@/types/forms/FormLayoutType";
import { FormMaxWidth } from "@/types/forms/FormMaxWidth";

export const registerChoiceConfig = {
  id: "register-choice",
  layout: FormLayoutType.VERTICAL,
  maxWidth: FormMaxWidth.MD,
  translation: "register.choice",
  allowStepSkip: false,
  showStepNavigation: false,
};
