import type { BaseResponseDto } from "../../_common/base-response.dto";

export interface NotificationSuccessData {
  sent: boolean;
  recipient: string;
  channels: string[];
  message: string;
}

export class NotificationResponseDto implements BaseResponseDto<NotificationSuccessData> {
  data?: NotificationSuccessData;
  meta?: {
    correlationId?: string;
    version?: string;
  };
  error?: {
    code: string;
    message: string;
    details?: any;
  };
}
