import type { BaseResponseDto } from "_common/base-response.dto";
import type { Candidate, ProtectedCandidateFields } from "candidates/candidate.entity";

export type CandidatePublic = Omit<Partial<Candidate>, ProtectedCandidateFields>;

export interface CandidatePublicResponseDto extends BaseResponseDto<CandidatePublic> {}
