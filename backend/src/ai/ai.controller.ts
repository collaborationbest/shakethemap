import { Controller, Get, Headers, Query, UseGuards } from "@nestjs/common";
import { BaseResponseDto } from "_common/base-response.dto";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { AIService } from "./ai.service";
import { GetSuggestionDto } from "./dtos/get-suggestion.dto";

@Controller("ai")
@UseGuards(JwtAuthGuard)
export class AIController {
  constructor(private readonly aiService: AIService) {}

  @Get("suggestions")
  async getSuggestion(
    @Query() dto: GetSuggestionDto,
    @Headers("x-correlation-id") correlationId: string,
  ): Promise<BaseResponseDto<string>> {
    const suggestion = await this.aiService.getSuggestion(dto.query, dto.context);

    return {
      data: suggestion,
      meta: {
        correlationId,
        version: "v1",
      },
    };
  }
}
