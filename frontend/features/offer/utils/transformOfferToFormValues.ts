// features/offer/utils/transformOfferToFormValues.ts

import { formatAddress } from "@/features/address/utils/format-address";
import type { Offer } from "../types/offer";

/**
 * Transforme une offre publique en valeurs de formulaire pour l'édition
 * @param offer - L'offre à transformer
 * @returns Les valeurs formatées pour le formulaire CreateOffer
 */
export function transformOfferToFormValues(offer: Offer): Record<string, any> {
  return {
    // Step 1 - Informations de base
    title: offer.title || undefined,
    description: offer.description || undefined,
    numberOfPositions: offer.numberOfPositions || 1,

    // Step 2 - Informations entreprise
    companyName: offer.companyName || undefined,
    companyRegistrationNumber: offer.companyRegistrationNumber || undefined,
    companyWebsite: offer.companyWebsite || undefined,
    companyAddress: formatAddress(offer.companyAddress) || null,
    companyLogo: offer.companyLogo || undefined,

    // Step 2 - Recruiter informations
    contactRecruiterTitle: offer.contactRecruiterTitle || undefined,
    recruiterFirstName: offer.recruiterFirstName || undefined,
    recruiterLastName: offer.recruiterLastName || undefined,
    recruiterPhone: offer.recruiterPhone || undefined,

    // Step 3 - Localisation et contrat
    workLocation: formatAddress(offer.workLocation) || null,
    contractType: offer.contractType || undefined,
    workTimeType: offer.workTimeType || undefined,
    hoursPerWeek: offer.hoursPerWeek ? Number(offer.hoursPerWeek) : undefined,
    missionStartType: offer.missionStartType || undefined,
    missionStartDate: offer.missionStartDate || undefined,
    parentalLeaveReplacement: offer.parentalLeaveReplacement || false,

    // Step 4 - Expérience et qualifications
    experienceRequired: Number(offer.experienceRequired) || 0,
    qualifications: offer.qualifications || undefined,
    training: offer.training || undefined,
    certifications: offer.certifications || undefined,

    // Step 5 - Permis et véhicule
    licenses: offer.licenses || [],
    vehicleRequired: offer.vehicleRequired || false,

    // Step 6 - Langues
    luxembourgishLevel: offer.luxembourgishLevel || "NA",
    germanLevel: offer.germanLevel || "NA",
    frenchLevel: offer.frenchLevel || "NA",
    englishLevel: offer.englishLevel || "NA",
    otherLanguages: offer.otherLanguages || undefined,

    // Remarques
    remarks: offer.remarks || undefined,
  };
}
