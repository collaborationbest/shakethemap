import type { Offer } from "@offers/offer.entity";
import type { BaseResponseDto } from "../../_common/base-response.dto";

export interface OfferResponseDto extends BaseResponseDto<Offer | null> {}

export interface OffersListResponseDto extends BaseResponseDto<Offer[]> {}
