import { Body, Controller, Post } from "@nestjs/common";
import { CreateWaitingListDto } from "./dtos/create-waiting-list.dto";
import { MarketingService } from "./marketing.service";
import { WaitingList } from "./waiting-list.entity";

@Controller("marketing")
export class MarketingController {
  constructor(private readonly marketingService: MarketingService) {}

  // Route publique pour ajouter un email à la waiting list
  @Post("waitinglist")
  async addToWaitingList(@Body() dto: CreateWaitingListDto): Promise<{
    success: boolean;
    message: string;
    data?: WaitingList;
  }> {
    const waitingListEntry = await this.marketingService.addToWaitingList(dto);

    return {
      success: true,
      message: "Successfully added to waiting list",
      data: waitingListEntry,
    };
  }
}
