import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { LoggerModule } from "../_common/logger/logger.module";
import { GoogleModule } from "../google/google.module";
import { AddressController } from "./address.controller";
import { Address } from "./address.entity";
import { AddressService } from "./address.service";

@Module({
  imports: [TypeOrmModule.forFeature([Address]), GoogleModule, LoggerModule],
  controllers: [AddressController],
  exports: [TypeOrmModule, AddressService],
  providers: [AddressService],
})
export class AddressModule {}
