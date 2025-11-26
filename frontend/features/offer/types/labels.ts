import { ContractType, ExperienceLevel, LanguageLevel, LicenseType, WorkTimeType } from "./enums";

export const EXPERIENCE_LEVEL_LABELS: Record<ExperienceLevel, string> = {
  [ExperienceLevel.LESS_THAN_ONE_YEAR]: "Moins d'un an",
  [ExperienceLevel.ONE_TO_THREE_YEARS]: "1-3 ans",
  [ExperienceLevel.THREE_TO_FIVE_YEARS]: "3-5 ans",
  [ExperienceLevel.FIVE_TO_TEN_YEARS]: "5-10 ans",
  [ExperienceLevel.MORE_THAN_TEN_YEARS]: "Plus de 10 ans",
};

export const CONTRACT_TYPE_LABELS: Record<ContractType, string> = {
  [ContractType.CDI]: "CDI",
  [ContractType.CDD]: "CDD",
  [ContractType.INTERIM]: "Intérim",
};

export const WORK_TIME_TYPE_LABELS: Record<WorkTimeType, string> = {
  [WorkTimeType.FULL_TIME]: "Temps plein",
  [WorkTimeType.PART_TIME]: "Temps partiel",
  [WorkTimeType.TO_BE_DEFINED]: "Mission à définir",
};

export const LICENSE_TYPE_LABELS: Record<LicenseType, string> = {
  [LicenseType.MOTO]: "Moto",
  [LicenseType.AUTO]: "Auto",
  [LicenseType.TRUCK]: "Camion",
  [LicenseType.OTHER]: "Autres",
};

export const LANGUAGE_LEVEL_LABELS: Record<LanguageLevel, string> = {
  [LanguageLevel.NA]: "N/A",
  [LanguageLevel.A]: "A",
  [LanguageLevel.B]: "B",
  [LanguageLevel.C]: "C",
};
