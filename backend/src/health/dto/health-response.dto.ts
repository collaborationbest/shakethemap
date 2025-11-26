import type { BaseResponseDto } from "../../_common/base-response.dto";

export interface HealthData {
  status: "ok" | "error";
  timestamp: string;
  uptime: number;
  version?: string;
  environment?: string;
}

export type HealthResponseDto = BaseResponseDto<HealthData>;
