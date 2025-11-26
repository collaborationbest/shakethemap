import { Injectable } from "@nestjs/common";
import { OfferPublic } from "@offers/dtos/offer-public-response.dto";
import { UpdateOfferDto } from "@offers/dtos/update-offer.dto";
import { Offer } from "@offers/offer.entity";
import { Address } from "addresses/address.entity";
import { Recruiter } from "recruiters/recruiter.entity";
import { DeepPartial } from "typeorm";

@Injectable()
export class OfferMapper {
  toOfferPublicDto(offer: Offer): OfferPublic {
    return {
      // Basic information
      id: offer.id,
      companyName: offer.companyName,
      companyRegistrationNumber: offer.companyRegistrationNumber,
      companyWebsite: offer.companyWebsite,
      companyAddress: offer.companyAddress,
      companyLogo: offer.companyLogo,
      title: offer.title,
      description: offer.description,
      numberOfPositions: offer.numberOfPositions,
      sectors: offer.sectors || [],
      experienceRequired: offer.experienceRequired,
      missionStartType: offer.missionStartType,
      missionStartDate: offer.missionStartDate,
      contractType: offer.contractType,
      parentalLeaveReplacement: offer.parentalLeaveReplacement,
      workLocation: offer.workLocation,
      workTimeType: offer.workTimeType,
      hoursPerWeek: offer.hoursPerWeek,
      remarks: offer.remarks,
      qualifications: offer.qualifications,
      certifications: offer.certifications,
      training: offer.training,
      licenses: offer.licenses || [],
      vehicleRequired: offer.vehicleRequired,
      luxembourgishLevel: offer.luxembourgishLevel,
      germanLevel: offer.germanLevel,
      frenchLevel: offer.frenchLevel,
      englishLevel: offer.englishLevel,
      otherLanguages: offer.otherLanguages,
      // Metadata
      createdAt: offer.createdAt,
      updatedAt: offer.updatedAt,
    };
  }

  toOfferPrivateDto(offer: Offer): Offer {
    return offer;
  }

  toEntity(
    dto: UpdateOfferDto,
    workLocation: Address,
    companyAddress: Address,
    recruiter: Recruiter,
  ): DeepPartial<Offer> {
    const experienceRequired = dto.experienceRequired?.toString();
    const offer: DeepPartial<Offer> = {
      ...dto,
      experienceRequired,
      recruiter,
      workLocation,
      companyAddress,
    };
    return offer;
  }
}
