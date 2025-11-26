import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { User } from "@users/entities/user.entity";
import { UsersModule } from "@users/users.module";
import { AddressModule } from "addresses/address.module";
import { RecruiterController } from "./recruiter.controller";
import { Recruiter } from "./recruiter.entity";
import { RecruiterService } from "./recruiter.service";

@Module({
  imports: [TypeOrmModule.forFeature([Recruiter, User]), AddressModule, UsersModule],
  controllers: [RecruiterController],
  providers: [RecruiterService],
  exports: [RecruiterService],
})
export class RecruitersModule {}
