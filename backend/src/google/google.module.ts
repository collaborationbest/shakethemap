import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { LoggerModule } from "../_common/logger/logger.module";
import { GoogleGeocodingService } from "./google-geocoding.service";
import { GooglePlaceService } from "./google-place-service";

@Module({
  imports: [ConfigModule, LoggerModule],
  providers: [GoogleGeocodingService, GooglePlaceService],
  exports: [GoogleGeocodingService, GooglePlaceService],
})
export class GoogleModule {}
