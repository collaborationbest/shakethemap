import { createOfferSchema } from "@/features/offer/validation/create-offer-schema";
import { FormLayoutType } from "@/types/forms/FormLayoutType";
import { FormMaxWidth } from "@/types/forms/FormMaxWidth";

export const createOfferConfig = {
  id: "create-offer",
  layout: FormLayoutType.VERTICAL,
  maxWidth: FormMaxWidth["2XL"],
  translation: "createOffer",
  validation: createOfferSchema,
  steps: [
    // step 1
    {
      id: "step1",
      fields: ["companyName", "companyAddress", "companyWebsite", "companyLogo"],
      completed: false,
    },
    // step 2
    {
      id: "step2",
      fields: [
        "contactRecruiterTitle",
        "recruiterFirstName",
        "recruiterLastName",
        "recruiterPhone",
      ],
      completed: false,
    },
    // step 3
    {
      id: "step3",
      fields: ["title", "numberOfPositions", "description", "sectors"],
      completed: false,
    },
    // step 4
    {
      id: "step4",
      fields: [
        "experienceRequired",
        "missionStartType",
        "missionStartDate",
        "contractType",
        "parentalLeaveReplacement",
        "workLocation",
        "workTimeType",
        "remarks",
      ],
      completed: false,
    },
    // step 5
    {
      id: "step5",
      fields: ["qualifications", "certifications", "training"],
      completed: false,
    },
    // step 6
    {
      id: "step6",
      fields: [
        "luxembourgishLevel",
        "germanLevel",
        "frenchLevel",
        "englishLevel",
        "otherLanguages",
      ],

      completed: false,
    },
    // step 7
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
