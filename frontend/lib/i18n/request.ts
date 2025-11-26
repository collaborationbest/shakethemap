import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";
import { routing } from "./routing";

// Define all translation files to load automatically
const translationFiles = [
  "layout",
  "mapPage",
  "homepage",
  "auth",
  "createOffer",
  "createOfferCompany",
  "createOfferJobDetails",
  "createOfferPersonal",
  "createOfferPreview",
  "createOfferWriting",
  "dashboard",
  "offer",
  "fillProfile",
  "profile",
  "publicProfile",
  "searchCriteria",
  "settings",
  "personalInfo",
  "accountInfo",
  "header",
  "offer/createOffer",
  "auth/login",
  "auth/register",
  "auth/forgotPassword",
  "auth/resetPassword",
  "profile/completeProfileEmployee",
  "profile/completeProfileEmployee2",
  "davidSonerCollab",
  "criteria/CriteriaCategory",
  "criteria/CriteriaContractType",
  "criteria/DateOption",
  "criteria/MapFilters",
  "profile/profileContent",
  "candicate",
  "utils",
  "recruiter/offers",
  "VerifyEmail",
  "dateField",
  "chat",
];

export default getRequestConfig(async ({ requestLocale }) => {
  // Typically corresponds to the `[locale]` segment
  const requested = await requestLocale;
  const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale;

  // Dynamically import all translation files
  const importPromises = translationFiles.map((file) =>
    import(`@locales/${locale}/${file}.json`).catch(() => ({ default: {} })),
  );

  const importedFiles = await Promise.all(importPromises);

  // Merge all messages
  const messages = importedFiles.reduce((acc, file) => {
    // biome-ignore lint/performance/noAccumulatingSpread: <>
    return { ...acc, ...(file?.default ?? {}) };
  }, {});

  return {
    locale,
    messages,
  };
});
