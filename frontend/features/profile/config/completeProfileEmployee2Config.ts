import { completeProfileEmployee2Schema } from "@/features/profile/validation/complete-profile-employee-2-schema";
import { FormLayoutType } from "@/types/forms/FormLayoutType";
import { FormMaxWidth } from "@/types/forms/FormMaxWidth";

export const completeProfileEmployee2Config = {
  id: "create-offer",
  layout: FormLayoutType.VERTICAL,
  maxWidth: FormMaxWidth["2XL"],
  translation: "completeProfileEmployee2",
  validation: completeProfileEmployee2Schema,
  steps: [
    // step 1 (schema: phone, birthDate)
    {
      id: "step1",
      fields: ["phone", "birthDate"],
      completed: false,
    },
    // step 2 (schema: yearsOfExperience, diploma, skills, cvUrl)
    {
      id: "step2",
      fields: ["yearsOfExperience", "diploma", "skills", "cvUrl"],
      completed: false,
    },
    // step 3 (schema: background, motivations, strengths, expectations)
    {
      id: "step3",
      fields: ["background", "motivations", "strengths", "expectations"],
      completed: false,
    },
    // recap (no fields)
    {
      id: "recap",
      fields: [],
      completed: false,
      optional: true,
      isRecap: true,
    },
  ],
  allowStepSkip: false,
  showStepNavigation: true,
};
