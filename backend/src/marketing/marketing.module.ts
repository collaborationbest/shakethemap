import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { MarketingController } from "./marketing.controller";
import { MarketingService } from "./marketing.service";
import { WaitingList } from "./waiting-list.entity";

@Module({
  imports: [TypeOrmModule.forFeature([WaitingList])],
  providers: [MarketingService],
  controllers: [MarketingController],
  exports: [MarketingService], // Export pour utilisation dans d'autres modules si nécessaire
})
export class MarketingModule {}
