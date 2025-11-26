// alerts/alert.module.ts
import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { LoggerModule } from "_common/logger/logger.module";
import { Candidate } from "candidates/candidate.entity";
import { AlertController } from "./alert.controller";
import { Alert } from "./alert.entity";
import { AlertService } from "./alert.service";

@Module({
  imports: [TypeOrmModule.forFeature([Alert, Candidate]), LoggerModule],
  providers: [AlertService],
  controllers: [AlertController],
})
export class AlertModule {}
