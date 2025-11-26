import type { BaseResponseDto } from "_common/base-response.dto";

// DTO pour la réponse email avec informations de vérification
export interface EmailResponseDto
  extends BaseResponseDto<{
    email: string;
    verified?: boolean;
  }> {}
