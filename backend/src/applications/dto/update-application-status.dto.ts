import type { ApplicationStatus } from "../application-status.enum";

export interface UpdateApplicationStatusDto {
  status: ApplicationStatus;
}
