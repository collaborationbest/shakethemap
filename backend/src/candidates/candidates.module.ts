import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { User } from "@users/entities/user.entity";
import { UsersModule } from "@users/users.module";
import { AddressModule } from "addresses/address.module";
import { OffersModule } from "offers/offers.module";
import { Candidate } from "./candidate.entity";
import { CandidateMapper } from "./candidate.mapper";
import { CandidateService } from "./candidate.service";
import { CandidatesController } from "./candidates.controller";

@Module({
  imports: [TypeOrmModule.forFeature([Candidate, User]), AddressModule, UsersModule, OffersModule],
  controllers: [CandidatesController],
  providers: [CandidateService, CandidateMapper],
  exports: [CandidateService],
})
export class CandidatesModule {}
