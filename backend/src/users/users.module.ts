import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Candidate } from "candidates/candidate.entity";
import { Recruiter } from "recruiters/recruiter.entity";
import { Address } from "../addresses/address.entity";
import { BrevoModule } from "../brevo/brevo.module";
import { GoogleModule } from "../google/google.module";
import { EmailChangeRequest } from "./entities/email-change-request.entity";
import { User } from "./entities/user.entity";
import { UsersService } from "./user.service";
import { UsersController } from "./users.controller";

@Module({
  providers: [UsersService],
  imports: [
    TypeOrmModule.forFeature([User, Recruiter, Candidate, EmailChangeRequest, Address]),
    BrevoModule,
    GoogleModule,
  ],
  controllers: [UsersController],
  exports: [UsersService], // très important pour qu'AuthModule y ait accès
})
export class UsersModule {}
