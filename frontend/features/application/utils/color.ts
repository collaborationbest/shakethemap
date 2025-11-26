import { ApplicationStatus } from "../types/application-status";

export function getStatusColor(status: ApplicationStatus): string {
  switch (status) {
    case ApplicationStatus.PENDING:
      return "text-yellow-600 bg-yellow-50";
    case ApplicationStatus.APPROVED:
      return "text-green-600 bg-green-50";
    case ApplicationStatus.REJECTED:
      return "text-red-600 bg-red-50";
    case ApplicationStatus.CANCELLED:
      return "text-red-600 bg-red-50";
    default:
      return "text-gray-600 bg-gray-50";
  }
}
