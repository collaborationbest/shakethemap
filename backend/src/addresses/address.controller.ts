import { Controller, Get, Query, Request, UseGuards } from "@nestjs/common";

// DTOs
import { BaseResponseDto } from "../_common/base-response.dto";
import { AuthenticatedRequest } from "../auth/dtos/authenticated-request.dto";
// Guards & Auth
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { AddressService } from "./address.service";

@Controller("addresses")
export class AddressController {
  constructor(private readonly addressService: AddressService) {}

  /**
   * Construit une réponse standard avec meta
   */
  private buildResponse<T>(data: T, correlationId: string): BaseResponseDto<T> {
    return {
      data,
      meta: {
        correlationId,
        version: "v1",
      },
    };
  }

  /**
   * Récupère le statut de complétion du profil employé
   */
  @Get("autocomplete")
  @UseGuards(JwtAuthGuard)
  async getAutocompleteAddresses(
    @Request() req: AuthenticatedRequest,
    @Query("query") query: string,
  ): Promise<BaseResponseDto<string | null>> {
    const { correlationId } = req;
    const decodedQuery = decodeURIComponent(query);
    const responseData = await this.addressService.getAutocompleteAddresses(decodedQuery);
    return this.buildResponse(responseData, correlationId);
  }
}
