// types/form/FormConfig.ts

import type { FormLayoutType } from "./FormLayoutType";
import type { FormMaxWidth } from "./FormMaxWidth";
import type { FormSidebar } from "./FormSidebar";
import type { FormStep } from "./FormStep";

export interface FormConfig {
  id: string;
  layout: FormLayoutType;
  maxWidth: FormMaxWidth;
  translation: string;
  steps?: FormStep[];
  sidebar?: FormSidebar;
  validation?: any;
  onSubmit?: (data: any) => Promise<void> | void;
  allowStepSkip?: boolean;
  showStepNavigation?: boolean;
  className?: string;
}
