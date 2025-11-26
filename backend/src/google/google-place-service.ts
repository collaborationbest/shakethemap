import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { AppLoggerService } from "../_common/logger/app-logger.service";

interface PlaceAutocompletionResponse {
  lat: number;
  predictions: Array<{
    description: string;
    matched_substrings: Array<{
      length: number;
      offset: number;
    }>;
    place_id: string;
    reference: string;
    structured_formatting: {
      main_text: string;
      main_text_matched_substrings: Array<{
        length: number;
        offset: number;
      }>;
      secondary_text: string;
    };
    terms: Array<{
      offset: number;
      value: string;
    }>;
    types: Array<string>;
  }>;
  status: string;
}

interface PlaceAutocompleteResult {
  predictions: Array<{
    description: string;
    place_id: string;
  }>;
  status: string;
}

interface AddressComponent {
  long_name: string;
  short_name: string;
  types: string[];
}

interface PlaceDetailsApiResponse {
  html_attributions: string[];
  result: {
    address_components: AddressComponent[];
    adr_address: string;
    formatted_address: string;
    geometry: {
      location: {
        lat: number;
        lng: number;
      };
      viewport: {
        northeast: {
          lat: number;
          lng: number;
        };
        southwest: {
          lat: number;
          lng: number;
        };
      };
    };
    icon: string;
    icon_background_color: string;
    icon_mask_base_uri: string;
    name: string;
    place_id: string;
    reference: string;
    types: string[];
    url: string;
    utc_offset: number;
    vicinity: string;
  };
  status: string;
}

export interface PlaceDetailsResponse {
  placeId: string;
  streetNumber: string | null;
  route: string | null;
  street_number: string | null;
  locality: string | null;
  country: string | null;
  postalCode: string | null;
  formattedAddress: string;
  lat: number;
  lng: number;
}

@Injectable()
export class GooglePlaceService {
  private readonly apiKey: string;
  private readonly baseUrl = "https://maps.googleapis.com/maps/api/place/";

  constructor(
    private readonly configService: ConfigService,
    private readonly logger: AppLoggerService,
  ) {
    this.apiKey = this.configService.get<string>("GOOGLE_API", "");

    if (!this.apiKey) {
      this.logger.warn(
        "GOOGLE_API not configured in environment variables",
        "GooglePlaceService.constructor",
      );
    } else {
      this.logger.info(
        "Google Place API configured successfully",
        "GooglePlaceService.constructor",
      );
    }
  }

  /*
   * @param query - The query to search for.
   * @param language - The language to use for the search.
   * @param countries - The countries to search in.
   * @returns The autocomplete address predictions.
   */
  async getAutocompleteAddress(
    query: string,
    language: string,
    countries: string[],
  ): Promise<PlaceAutocompleteResult | null> {
    try {
      const url = `${this.baseUrl}autocomplete/json?input=${encodeURIComponent(query)}&key=${this.apiKey}&language=${language}&components=country:${countries.join("|country:")}&types=geocode`;

      const response = await fetch(url);

      if (!response.ok) {
        const errorMsg = `Google Places API HTTP error: ${response.status} ${response.statusText}`;
        this.logger.error(
          errorMsg,
          "GooglePlaceService.getAutocompleteAddress",
          new Error(errorMsg),
        );
        throw new Error(errorMsg);
      }

      const data: PlaceAutocompletionResponse = await response.json();

      if (data.status !== "OK" && data.status !== "ZERO_RESULTS") {
        const errorMsg = `Google Places API error: ${data.status}`;
        this.logger.error(
          errorMsg,
          "GooglePlaceService.getAutocompleteAddress",
          new Error(errorMsg),
        );
        throw new Error(errorMsg);
      }

      if (!data.predictions || data.predictions.length === 0) {
        this.logger.debug("No predictions found", "GooglePlaceService.getAutocompleteAddress");
        return null;
      }

      const result: PlaceAutocompleteResult = {
        predictions: data.predictions.map((prediction) => ({
          description: prediction.description,
          place_id: prediction.place_id,
        })),
        status: data.status,
      };

      return result;
    } catch (error) {
      this.logger.error(
        "Error calling Google Places Autocomplete API",
        "GooglePlaceService.getAutocompleteAddress",
        error as Error,
      );
      throw error;
    }
  }

  /*
   * @param placeId - The place ID to get details for.
   * @param language - The language to use for the search.
   * @returns The place details with parsed address components.
   */
  async getPlaceDetails(
    placeId: string,
    language: string = "fr",
  ): Promise<PlaceDetailsResponse | null> {
    try {
      const url = `${this.baseUrl}details/json?place_id=${placeId}&key=${this.apiKey}&language=${language}&fields=address_components,formatted_address,geometry,name,place_id`;

      const response = await fetch(url);

      if (!response.ok) {
        const errorMsg = `Google Place Details API HTTP error: ${response.status} ${response.statusText}`;
        this.logger.error(errorMsg, "GooglePlaceService.getPlaceDetails", new Error(errorMsg));
        throw new Error(errorMsg);
      }

      const data: PlaceDetailsApiResponse = await response.json();

      console.log("data ", data);

      // Parse address components
      const addressComponents = data.result.address_components;
      const result: PlaceDetailsResponse = {
        streetNumber: this.findAddressComponent(addressComponents, "street_number"),
        route: this.findAddressComponent(addressComponents, "route"),
        locality: this.findAddressComponent(addressComponents, "locality"),
        country: this.findAddressComponent(addressComponents, "country"),
        postalCode: this.findAddressComponent(addressComponents, "postal_code"),
        street_number: this.findAddressComponent(addressComponents, "street_number"),
        placeId: data.result.place_id,
        formattedAddress: data.result.formatted_address,
        lat: data.result.geometry.location.lat,
        lng: data.result.geometry.location.lng,
      };

      return result;
    } catch (error) {
      this.logger.error(
        "Error calling Google Place Details API",
        "GooglePlaceService.getPlaceDetails",
        error as Error,
      );
      throw error;
    }
  }

  /**
   * Helper method to find an address component by type
   */
  private findAddressComponent(components: AddressComponent[], type: string): string | null {
    const component = components.find((c) => c.types.includes(type));
    return component ? component.long_name : null;
  }
}
