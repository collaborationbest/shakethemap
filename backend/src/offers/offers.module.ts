import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Address } from "../addresses/address.entity";
import { AddressModule } from "../addresses/address.module";
import { NotificationsModule } from "../notifications/notifications.module";
import { RecruitersModule } from "../recruiters/recruiters.module";
import { User } from "../users/entities/user.entity";
import { UsersModule } from "../users/users.module";
import { Offer } from "./offer.entity";
import { OffersController } from "./offers.controller";
import { OfferMapper } from "./services/offer.mapper";
import { OffersService } from "./services/offers.service";

@Module({
  imports: [
    TypeOrmModule.forFeature([Offer, User, Address]),
    AddressModule,
    NotificationsModule,
    RecruitersModule,
    UsersModule,
  ],
  controllers: [OffersController],
  providers: [OffersService, OfferMapper],
  exports: [OffersService],
})
export class OffersModule {}
