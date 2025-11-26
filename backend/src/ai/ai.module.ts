import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { LoggerModule } from "../_common/logger/logger.module";
import { AIController } from "./ai.controller";
import { AIService } from "./ai.service";

@Module({
  imports: [LoggerModule, ConfigModule],
  controllers: [AIController],
  providers: [AIService],
  exports: [AIService],
})
export class AIModule {}
