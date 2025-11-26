import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import type { Repository } from "typeorm";
import { AppLoggerService } from "../_common/logger/app-logger.service";
import { GoogleGeocodingService } from "../google/google-geocoding.service";
import { GooglePlaceService } from "../google/google-place-service";
import { Address } from "./address.entity";

@Injectable()
export class AddressService {
  constructor(
    @InjectRepository(Address) readonly addressRepo: Repository<Address>,
    private readonly googleGeocodingService: GoogleGeocodingService,
    private readonly googlePlaceService: GooglePlaceService,
    private readonly logger: AppLoggerService,
  ) {}

  async getAutocompleteAddresses(query: string): Promise<string | null> {
    try {
      this.logger.debug(
        "Getting autocomplete addresses",
        "AddressService.getAutocompleteAddresses",
        { query },
      );

      const autocompleteResult = await this.googlePlaceService.getAutocompleteAddress(query, "fr", [
        "FR",
        "LU",
      ]);

      return autocompleteResult?.predictions[0]?.description ?? null;
    } catch (err) {
      this.logger.error(
        "Error getting autocomplete addresses",
        "AddressService.getAutocompleteAddresses",
        err as Error,
      );
      throw new Error("Error getting autocomplete addresses");
    }
  }

  async createFromAddressString(addressString: string): Promise<Address> {
    try {
      const result = await this.googlePlaceService.getAutocompleteAddress(addressString, "fr", [
        "FR",
        "LU",
      ]);
      const placeId = result?.predictions[0]?.place_id;
      const geoCodeResult = await this.googleGeocodingService.geocodeAddressWithPlacesId(placeId!);
      const placeResult = await this.googlePlaceService.getPlaceDetails(placeId!);

      const address = this.addressRepo.create({
        line1: placeResult?.route ?? "",
        postcode: placeResult?.postalCode ?? "",
        country: placeResult?.country ?? "",
        city: placeResult?.locality ?? "",
        lat: geoCodeResult?.lat ?? 0,
        long: geoCodeResult?.lng ?? 0,
        street_number: placeResult?.street_number ?? "",
        placeId: placeResult?.placeId ?? "",
        formattedAddress: placeResult?.formattedAddress ?? "",
      });

      return await this.addressRepo.save(address);
    } catch (err) {
      this.logger.error(
        "Error creating address from string",
        "AddressService.createFromAddressString",
        err as Error,
      );
      throw new Error("Error creating address from string");
    }
  }

  async calculateDistance(address1: Address, address2: Address): Promise<number> {
    // do it without google api
    const distance = Math.sqrt(
      (address1.lat - address2.lat) ** 2 + (address1.long - address2.long) ** 2,
    );
    return distance;
  }
}
