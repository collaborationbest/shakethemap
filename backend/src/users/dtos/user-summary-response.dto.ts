export class UserSummaryResponseDto {
  id: string;
  name: string;
  avatar?: string | undefined;
  role: "employee" | "pro";
  profileId?: string | undefined;
}
