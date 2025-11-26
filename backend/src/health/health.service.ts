import { Injectable } from "@nestjs/common";
import { AppLoggerService } from "_common/logger/app-logger.service";
import type { HealthResponseDto } from "./dto/health-response.dto";

@Injectable()
export class HealthService {
  private readonly startTime = Date.now();

  constructor(private readonly logger: AppLoggerService) {}

  async getHealthStatus(): Promise<HealthResponseDto> {
    this.logger.debug("Getting health status", "HealthService.getHealthStatus");

    const currentTime = Date.now();
    const uptime = Math.floor((currentTime - this.startTime) / 1000);

    const healthResponse: HealthResponseDto = {
      data: {
        status: "ok",
        timestamp: new Date().toISOString(),
        uptime,
        version: process.env.APP_VERSION || "1.0.0",
        environment: process.env.NODE_ENV || "development",
      },
    };

    return healthResponse;
  }
}
