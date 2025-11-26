import { HttpModule } from "@nestjs/axios";
import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { LoggerModule } from "../_common/logger/logger.module";
import { BrevoService } from "./brevo.service";

@Module({
  imports: [HttpModule, ConfigModule, LoggerModule],
  providers: [BrevoService],
  exports: [BrevoService],
})
export class BrevoModule {}
