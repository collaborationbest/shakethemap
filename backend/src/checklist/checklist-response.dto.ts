import type { BaseResponseDto } from "../_common/base-response.dto";
import type { ChecklistItemDto } from "./checklist-item.dto";

export type ChecklistResponseDto = BaseResponseDto<ChecklistItemDto[]>;
