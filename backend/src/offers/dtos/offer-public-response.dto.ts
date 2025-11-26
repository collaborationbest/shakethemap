import type { Address } from "addresses/address.entity";
import type { BaseResponseDto } from "../../_common/base-response.dto";

export interface OfferPublic {
  id: string;

  // ------------------------------------------------ //
  // ------------- Company informations ------------- //
  // ------------------------------------------------ //
  companyName: string;
  companyRegistrationNumber: string | undefined;
  companyWebsite: string | undefined;
  companyAddress: Address | undefined;
  companyLogo: string | undefined;

  // ------------------------------------------------ //
  // -------------- Recruiter informations ---------- //
  // ------------------------------------------------ //

  // DO NOT RETURN RECRUITER INFORMATION FOR PUBLIC OFFERS
  //contactRecruiterTitle: string;
  //recruiterFirstName: string;
  //recruiterLastName: string;
  //recruiterPhone: string;

  // ------------------------------------------------ //
  // --------------- Job description ---------------- //
  // ------------------------------------------------ //
  title: string;
  description: string;
  numberOfPositions: number;
  sectors: string[];
  // ------------------------------------------------ //
  // -------------------- Conditions ---------------- //
  // ------------------------------------------------ //
  experienceRequired: string;
  missionStartType: string;
  missionStartDate: string | undefined;
  contractType: string;
  parentalLeaveReplacement: boolean;
  workLocation: Address;
  workTimeType: string;
  hoursPerWeek: number | undefined;
  remarks: string | undefined;

  // ------------------------------------------------ //
  // -------------------- Skills -------------------- //
  // ------------------------------------------------ //
  qualifications: string | undefined;
  certifications: string | undefined;
  training: string | undefined;
  licenses: string[];
  vehicleRequired: boolean;

  // ------------------------------------------------ //
  // -------------------- Languages ----------------- //
  // ------------------------------------------------ //
  luxembourgishLevel: string;
  germanLevel: string;
  frenchLevel: string;
  englishLevel: string;
  otherLanguages: string | undefined;

  // ------------------------------------------------ //
  // -------------------- Metadata ------------------ //
  // ------------------------------------------------ //
  createdAt: Date;
  updatedAt: Date;
}

export interface OfferPublicResponseDto extends BaseResponseDto<OfferPublic> {}

export interface OffersListPublicResponseDto extends BaseResponseDto<OfferPublic[]> {}
