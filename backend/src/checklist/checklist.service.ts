import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Candidate } from "candidates/candidate.entity";
import type { Repository } from "typeorm";
import { AppLoggerService } from "../_common/logger/app-logger.service";
import { User } from "../users/entities/user.entity";
import type { ChecklistItemDto } from "./checklist-item.dto";

@Injectable()
export class ChecklistService {
  constructor(
    @InjectRepository(User) readonly userRepository: Repository<User>,
    @InjectRepository(Candidate) readonly candidateRepository: Repository<Candidate>,
    private readonly logger: AppLoggerService,
  ) {}

  async getEmployeeChecklist(userId: string): Promise<ChecklistItemDto[]> {
    this.logger.debug("Getting checklist for user", "ChecklistService.getEmployeeChecklist", {
      userId,
    });

    const user = await this.userRepository.findOne({
      where: { id: userId },
      relations: ["candidate", "candidate.address"],
    });

    if (!user) {
      this.logger.warn("User not found", "ChecklistService.getEmployeeChecklist", { userId });
      throw new Error("User not found");
    }

    const checklist: ChecklistItemDto[] = [];

    // Vérification de l'email
    checklist.push({
      id: "email-verification",
      title: "Vérifiez votre email",
      description: "Confirmez votre adresse email pour accéder à toutes les fonctionnalités",
      isCompleted: user.emailVerified,
      priority: "high",
      category: "verification",
      actionUrl: "/verify-email",
    });

    const profile = user.candidate;

    // Création du profil
    checklist.push({
      id: "create-profile",
      title: "Créez votre profil",
      description: "Créez votre profil employé pour commencer à postuler",
      isCompleted: !!profile,
      priority: "high",
      category: "profile",
      actionUrl: "/r/dashboard",
    });

    // Informations de base
    checklist.push({
      id: "basic-info",
      title: "Complétez vos informations personnelles",
      description: "Ajoutez votre prénom et nom pour que les recruteurs puissent vous identifier",
      isCompleted: !!(profile?.firstName && profile?.lastName),
      priority: "high",
      category: "profile",
      actionUrl: "/personal-info",
    });

    // Photo de profil
    checklist.push({
      id: "profile-picture",
      title: "Ajoutez une photo de profil",
      description: "Une photo professionnelle augmente vos chances d'être remarqué",
      isCompleted: !!profile?.picture,
      priority: "medium",
      category: "profile",
      actionUrl: "/personal-info",
    });

    // Numéro de téléphone
    checklist.push({
      id: "phone-number",
      title: "Ajoutez votre numéro de téléphone",
      description: "Facilitez le contact avec les recruteurs",
      isCompleted: !!profile?.phone,
      priority: "medium",
      category: "profile",
      actionUrl: "/personal-info",
    });

    // Date de naissance
    checklist.push({
      id: "birth-date",
      title: "Ajoutez votre date de naissance",
      description: "Information requise pour certaines offres d'emploi",
      isCompleted: !!profile?.birthDate,
      priority: "low",
      category: "profile",
      actionUrl: "/personal-info",
    });

    // Adresse
    checklist.push({
      id: "address",
      title: "Ajoutez votre adresse",
      description: "Permettez aux recruteurs de trouver des offres près de chez vous",
      isCompleted: !!profile?.address,
      priority: "medium",
      category: "profile",
      actionUrl: "/personal-info",
    });

    this.logger.debug("Generated checklist items", "ChecklistService.getEmployeeChecklist", {
      userId,
      itemCount: checklist.length,
    });
    return checklist;
  }
}
