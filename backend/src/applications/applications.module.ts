import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Candidate } from "candidates/candidate.entity";
import { LoggerModule } from "../_common/logger/logger.module";
import { ChatModule } from "../chat/chat.module";
import { Offer } from "../offers/offer.entity";
import { Application } from "./application.entity";
import { ApplicationsController } from "./applications.controller";
import { ApplicationsService } from "./applications.service";

@Module({
  imports: [TypeOrmModule.forFeature([Application, Candidate, Offer]), ChatModule, LoggerModule],
  controllers: [ApplicationsController],
  providers: [ApplicationsService],
  exports: [ApplicationsService],
})
export class ApplicationsModule {}
