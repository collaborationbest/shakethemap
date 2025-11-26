import { Injectable } from "@nestjs/common";
import { type Candidate, protectedCandidateFields } from "./candidate.entity";
import type { CandidatePublic } from "./dtos/candidate-public.dto";

@Injectable()
export class CandidateMapper {
  toCandidatePublic(candidate: Candidate): CandidatePublic {
    const clone = { ...candidate };
    for (const field of protectedCandidateFields) {
      delete clone[field as keyof Candidate];
    }
    return clone as CandidatePublic;
  }
}
