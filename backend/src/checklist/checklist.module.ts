import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Candidate } from "candidates/candidate.entity";
import { LoggerModule } from "../_common/logger/logger.module";
import { User } from "../users/entities/user.entity";
import { ChecklistController } from "./checklist.controller";
import { ChecklistService } from "./checklist.service";

@Module({
  imports: [TypeOrmModule.forFeature([User, Candidate]), LoggerModule],
  controllers: [ChecklistController],
  providers: [ChecklistService],
  exports: [ChecklistService],
})
export class ChecklistModule {}
