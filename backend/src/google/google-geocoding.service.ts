import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { AppLoggerService } from "../_common/logger/app-logger.service";

interface GeocodingResult {
  lat: number;
  lng: number;
  formattedAddress: string;
  placeId?: string;
}

interface GeocodeResponse {
  results: Array<{
    formatted_address: string;
    geometry: {
      location: {
        lat: number;
        lng: number;
      };
    };
    place_id: string;
  }>;
  status: string;
}

@Injectable()
export class GoogleGeocodingService {
  private readonly apiKey: string;
  private readonly baseUrl = "https://maps.googleapis.com/maps/api/geocode/json";

  constructor(
    private readonly configService: ConfigService,
    private readonly logger: AppLoggerService,
  ) {
    this.apiKey = this.configService.get<string>("GOOGLE_API", "");

    if (!this.apiKey) {
      this.logger.warn(
        "GOOGLE_API not configured in environment variables",
        "GoogleGeocodingService.constructor",
      );
    } else {
      this.logger.info(
        "Google Geocoding API configured successfully",
        "GoogleGeocodingService.constructor",
      );
    }
  }

  /**
   * Géocoder une adresse pour obtenir les coordonnées GPS
   */
  async geocodeAddress(address: string): Promise<GeocodingResult | null> {
    this.logger.debug("Geocoding address", "GoogleGeocodingService.geocodeAddress", { address });

    if (!address || !address.trim()) {
      return null;
    }

    try {
      const encodedAddress = encodeURIComponent(address.trim());
      const url = `${this.baseUrl}?address=${encodedAddress}&key=${this.apiKey}&region=fr&components=country:FR|country:LU`;

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error(`Geocoding API request failed: ${response.status}`);
      }

      const data: GeocodeResponse = await response.json();

      if (data.status === "OK" && data.results && data.results.length > 0) {
        const result = data.results[0];

        if (result?.geometry?.location) {
          const geocodingResult: GeocodingResult = {
            lat: result.geometry.location.lat,
            lng: result.geometry.location.lng,
            formattedAddress: result.formatted_address,
            placeId: result.place_id,
          };

          return geocodingResult;
        }
      }

      this.logger.warn("Geocoding failed for address", "GoogleGeocodingService.geocodeAddress", {
        address,
        status: data.status,
      });
      return null;
    } catch (error) {
      this.logger.error(
        "Error geocoding address",
        "GoogleGeocodingService.geocodeAddress",
        error as Error,
      );
      return null;
    }
  }

  async geocodeAddressWithPlacesId(placeId: string): Promise<GeocodingResult | null> {
    if (!placeId || !placeId.trim()) {
      return null;
    }

    const url = `${this.baseUrl}?place_id=${placeId}&key=${this.apiKey}`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Geocoding API request failed: ${response.status}`);
    }

    const data: GeocodeResponse = await response.json();

    if (data.status === "OK" && data.results && data.results.length > 0) {
      const result = data.results[0];

      if (result?.geometry?.location) {
        const geocodingResult: GeocodingResult = {
          lat: result.geometry.location.lat,
          lng: result.geometry.location.lng,
          formattedAddress: result.formatted_address,
          placeId: result.place_id,
        };

        return geocodingResult;
      }
    }

    this.logger.warn(
      "Geocoding failed for placeId",
      "GoogleGeocodingService.geocodeAddressWithPlacesId",
      { placeId, status: data.status },
    );
    return null;
  }

  /**
   * Géocoder une adresse et retourner seulement les coordonnées
   */
  async getCoordinates(address: string): Promise<{ lat: number; lng: number } | null> {
    this.logger.debug("Getting coordinates for address", "GoogleGeocodingService.getCoordinates", {
      address,
    });

    const result = await this.geocodeAddress(address);

    if (result) {
      return {
        lat: result.lat,
        lng: result.lng,
      };
    }

    return null;
  }

  /**
   * Géocoder plusieurs adresses en lot
   */
  async geocodeMultipleAddresses(addresses: string[]): Promise<(GeocodingResult | null)[]> {
    this.logger.debug(
      "Geocoding multiple addresses",
      "GoogleGeocodingService.geocodeMultipleAddresses",
      {
        count: addresses.length,
      },
    );

    const promises = addresses.map((address) => this.geocodeAddress(address));
    return Promise.all(promises);
  }

  /**
   * Valider qu'une adresse peut être géocodée
   */
  async validateAddress(address: string): Promise<boolean> {
    this.logger.debug("Validating address", "GoogleGeocodingService.validateAddress", { address });

    const result = await this.geocodeAddress(address);
    return result !== null;
  }
}
