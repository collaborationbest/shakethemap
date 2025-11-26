import { Controller, Get, Request } from "@nestjs/common";
import type { HealthResponseDto } from "./dto/health-response.dto";
import { HealthService } from "./health.service";

@Controller("health")
export class HealthController {
  constructor(private readonly healthService: HealthService) {}

  @Get()
  async getHealth(@Request() _req: any): Promise<HealthResponseDto> {
    return this.healthService.getHealthStatus();
  }
}
