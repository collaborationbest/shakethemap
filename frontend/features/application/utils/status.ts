import { ApplicationStatus } from "../types/application-status";

type TFunc = (key: string) => string;

export function getStatusLabel(status: ApplicationStatus, t: TFunc): string {
  switch (status) {
    case ApplicationStatus.PENDING:
      return t("status.pending");
    case ApplicationStatus.APPROVED:
      return t("status.approved");
    case ApplicationStatus.REJECTED:
      return t("status.rejected");
    case ApplicationStatus.CANCELLED:
      return t("status.cancelled");
    default:
      return t("status.unknown");
  }
}
