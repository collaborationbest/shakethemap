import { ForbiddenException, Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { AppLoggerService } from "_common/logger/app-logger.service";
import { Candidate } from "candidates/candidate.entity";
import type { Repository } from "typeorm";
import { Alert } from "./alert.entity";
import type { CreateAlertDto } from "./dto/create-alert.dto";
import type { UpdateAlertDto } from "./dto/update-alert.dto";

@Injectable()
export class AlertService {
  constructor(
    @InjectRepository(Alert) readonly alertRepository: Repository<Alert>,
    @InjectRepository(Candidate)
    readonly candidateRepository: Repository<Candidate>,

    private readonly logger: AppLoggerService,
  ) {}

  // 📋 FIND BY USER ID (une seule alerte par utilisateur)
  async findByUserId(userId: string): Promise<Alert | null> {
    this.logger.debug("Finding alert for user", "AlertService.findByUserId", { userId });

    return await this.alertRepository.findOne({
      where: {
        candidate: {
          user: { id: userId },
        },
      },
      relations: ["contractTypes", "candidate"],
    });
  }

  // 🟢 CREATE OR UPDATE (une seule alerte par utilisateur)
  async createOrUpdate(userId: string, dto: CreateAlertDto): Promise<Alert> {
    this.logger.debug("Creating or updating alert for user", "AlertService.createOrUpdate", {
      userId,
    });

    const candidate = await this.candidateRepository.findOne({
      where: { user: { id: userId } },
      relations: ["alert", "alert.contractTypes"],
    });

    if (!candidate) {
      throw new NotFoundException("Candidate profile not found for this user");
    }

    let alert: Alert;

    if (candidate.alerts) {
      alert = candidate.alerts;
      // Mise à jour de l'alerte existante
      Object.assign(alert, {
        distance: dto.distance,
        notifyByEmail: dto.notifyByEmail ?? alert.notifyByEmail,
        notifyBySms: dto.notifyBySms ?? alert.notifyBySms,
        notifyByWhatsapp: dto.notifyByWhatsapp ?? alert.notifyByWhatsapp,
        jobTitles: dto.jobTitles || alert.jobTitles,
        searchAddress: dto.searchAddress,
      });
    } else {
      // Création d'une nouvelle alerte
      const alertData: any = {
        candidate,
        notifyByEmail: dto.notifyByEmail ?? true,
        notifyBySms: dto.notifyBySms ?? false,
        notifyByWhatsapp: dto.notifyByWhatsapp ?? false,
        jobTitles: dto.jobTitles || [],
      };

      // Ajouter les propriétés optionnelles seulement si elles ne sont pas undefined
      if (dto.distance !== undefined) {
        alertData.distance = dto.distance;
      }
      if (dto.searchAddress !== undefined) {
        alertData.searchAddress = dto.searchAddress;
      }

      alert = this.alertRepository.create(alertData) as unknown as Alert;
    }

    return await this.alertRepository.save(alert);
  }

  async updateIfOwned(alertId: number, userId: string, dto: UpdateAlertDto): Promise<Alert> {
    this.logger.debug("Updating alert", AlertService.name, { alertId, userId });

    const alert = await this.alertRepository.findOne({
      where: { id: alertId },
      relations: ["candidate", "candidate.user"],
    });

    if (!alert) {
      this.logger.warn("Alert not found", "AlertService.updateIfOwned", { alertId });
      throw new NotFoundException("Alert not found");
    }

    if (alert.candidate.user.id !== userId) {
      this.logger.warn("User does not own alert", "AlertService.updateIfOwned", {
        alertId,
        userId,
        ownerId: alert.candidate.user.id,
      });
      throw new ForbiddenException("You do not own this alert");
    }

    Object.assign(alert, dto);

    return await this.alertRepository.save(alert);
  }

  async deleteByUserId(userId: string): Promise<void> {
    this.logger.debug("Deleting alert for user", "AlertService.deleteByUserId", { userId });

    const alert = await this.alertRepository.findOne({
      where: {
        candidate: {
          user: { id: userId },
        },
      },
      relations: ["candidate", "candidate.user"],
    });

    if (alert) {
      await this.alertRepository.remove(alert);
    }
  }
}
