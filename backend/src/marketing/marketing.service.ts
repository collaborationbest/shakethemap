import { ConflictException, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import type { Repository } from "typeorm";
import type { CreateWaitingListDto } from "./dtos/create-waiting-list.dto";
import { WaitingList } from "./waiting-list.entity";

@Injectable()
export class MarketingService {
  constructor(@InjectRepository(WaitingList) readonly waitingListRepo: Repository<WaitingList>) {}

  async addToWaitingList(dto: CreateWaitingListDto): Promise<WaitingList> {
    // Vérifier si l'email existe déjà
    const existingEntry = await this.waitingListRepo.findOne({
      where: { email: dto.email },
    });

    if (existingEntry) {
      throw new ConflictException("This email is already registered in the waiting list");
    }

    // Créer et sauvegarder la nouvelle entrée
    const waitingListEntry = new WaitingList();
    waitingListEntry.email = dto.email;
    waitingListEntry.role = dto.role;

    if (dto.source) {
      waitingListEntry.source = dto.source;
    }

    return await this.waitingListRepo.save(waitingListEntry);
  }

  async getAllWaitingListEntries(): Promise<WaitingList[]> {
    return await this.waitingListRepo.find({
      order: { createdAt: "DESC" },
    });
  }

  async getWaitingListByRole(role: string): Promise<WaitingList[]> {
    return await this.waitingListRepo.find({
      where: { role: role as any },
      order: { createdAt: "DESC" },
    });
  }
}
