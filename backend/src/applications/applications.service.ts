import { ConversationStatus } from "@chat/entities/conversation-status.enum";
import {
  ConflictException,
  ForbiddenException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Candidate } from "candidates/candidate.entity";
import { Repository } from "typeorm";
import { AppLoggerService } from "../_common/logger/app-logger.service";
import { ChatService } from "../chat/services/chat.service";
import { Offer } from "../offers/offer.entity";
import { User } from "../users/entities/user.entity";
import { UserRole } from "../users/user-role.enum";
import { Application } from "./application.entity";
import { ApplicationStatus } from "./application-status.enum";
import { CreateApplicationDto } from "./dto/create-application.dto";
import { UpdateApplicationStatusDto } from "./dto/update-application-status.dto";

@Injectable()
export class ApplicationsService {
  constructor(
    @InjectRepository(Application) readonly applicationRepository: Repository<Application>,
    @InjectRepository(Candidate) readonly candidateRepository: Repository<Candidate>,
    @InjectRepository(Offer) readonly offerRepository: Repository<Offer>,
    private chatService: ChatService,
    private readonly logger: AppLoggerService,
  ) {}

  async create(
    createApplicationDto: CreateApplicationDto,
    currentUser: User,
  ): Promise<Application> {
    const { offerId, firstMessage } = createApplicationDto;

    // Vérifier que l'employé et l'offre existent
    const candidate = await this.candidateRepository.findOneOrFail({
      where: { user: { id: currentUser.id } },
      relations: ["user"],
    });
    const offer = await this.offerRepository.findOneOrFail({
      where: { id: offerId },
    });

    // Vérifier qu'il n'y a pas déjà une candidature pour cette combinaison
    const existingApplication = await this.applicationRepository.findOne({
      where: {
        candidate: { user: { id: currentUser.id } },
        offer: { id: offerId },
      },
    });

    if (existingApplication) {
      throw new ConflictException("Application already exists for this offer");
    }

    // Créer la candidature
    const application = this.applicationRepository.create({
      candidate,
      offer,
      status: ApplicationStatus.PENDING,
    });

    const savedApplication = await this.applicationRepository.save(application);

    // Créer automatiquement une conversation pour cette candidature
    try {
      const conversation = await this.chatService.createConversation(
        currentUser.id,
        offerId,
        firstMessage || "Bonjour, je suis intéressé(e) par cette offre.",
      );
      if (!conversation) {
        throw new Error("Conversation not created");
      }
    } catch (error) {
      // Si la conversation existe déjà ou autre erreur, on ne fait rien
      this.logger.error("Conversation creation failed or already exists:");
      this.logger.error(error instanceof Error ? error.message : "Unknown error");
      throw error;
    }

    return savedApplication;
  }

  async findAll(currentUser: User): Promise<Application[]> {
    this.logger.debug("Finding all applications", "ApplicationsService.findAll", {
      userId: currentUser.id,
      userRole: currentUser.role,
    });

    // Seuls les admins peuvent voir toutes les applications
    if (currentUser.role === UserRole.ADMIN) {
      return this.applicationRepository.find({
        relations: ["candidate", "candidate.user", "offer", "offer.recruiter"],
      });
    }

    // Les employés voient seulement leurs applications
    if (currentUser.role === UserRole.EMPLOYEE) {
      return this.applicationRepository.find({
        where: { candidate: { user: { id: currentUser.id } } },
        relations: ["candidate", "candidate.user", "offer", "offer.recruiter"],
      });
    }

    // Les recruteurs voient les applications pour leurs offres
    if (currentUser.role === UserRole.PRO) {
      return this.applicationRepository.find({
        where: { offer: { recruiter: { user: { id: currentUser.id } } } },
        relations: ["candidate", "candidate.user", "offer", "offer.recruiter"],
      });
    }

    return [];
  }

  async findOne(id: string, currentUser: User): Promise<Application> {
    this.logger.debug("Finding application by id", "ApplicationsService.findOne", {
      applicationId: id,
      userId: currentUser.id,
    });

    const application = await this.applicationRepository.findOne({
      where: { id },
      relations: [
        "candidate",
        "candidate.user",
        "offer",
        "offer.recruiter",
        "offer.recruiter.user",
      ],
    });

    if (!application) {
      throw new NotFoundException("Application not found");
    }

    // Vérifier les autorisations
    const isOwner = application.candidate.user.id === currentUser.id;
    const isRecruiter = application.offer.recruiter.user.id === currentUser.id;
    const isAdmin = currentUser.role === UserRole.ADMIN;

    if (!isOwner && !isRecruiter && !isAdmin) {
      throw new ForbiddenException("Access denied");
    }

    return application;
  }

  async findByCandidate(candidateId: string, currentUser: User): Promise<Application[]> {
    this.logger.debug(
      "Finding applications by candidate profile",
      "ApplicationsService.findByCandidateProfile",
      {
        candidateId,
        userId: currentUser.id,
      },
    );

    // Vérifier que l'employé existe et appartient à l'utilisateur connecté
    const candidate = await this.candidateRepository.findOne({
      where: { id: candidateId },
      relations: ["user"],
    });

    if (!candidate) {
      throw new NotFoundException("Candidate not found");
    }

    const isOwner = candidate.user.id === currentUser.id;
    const isAdmin = currentUser.role === UserRole.ADMIN;

    if (!isOwner && !isAdmin) {
      throw new ForbiddenException("Access denied");
    }

    return this.applicationRepository.find({
      where: { candidate: { id: candidateId } },
      relations: ["offer", "offer.recruiter"],
      order: { createdAt: "DESC" },
    });
  }

  async findByOffer(offerId: string, currentUser: User): Promise<Application[]> {
    this.logger.debug("Finding applications by offer", "ApplicationsService.findByOffer", {
      offerId,
      userId: currentUser.id,
    });

    // Vérifier que l'offre existe et appartient à l'utilisateur connecté
    const offer = await this.offerRepository.findOne({
      where: { id: offerId },
      relations: ["recruiter", "recruiter.user"],
    });

    if (!offer) {
      throw new NotFoundException("Offer not found");
    }

    const isRecruiter = offer.recruiter.user.id === currentUser.id;
    const isAdmin = currentUser.role === UserRole.ADMIN;

    if (!isRecruiter && !isAdmin) {
      throw new ForbiddenException("Access denied");
    }

    return this.applicationRepository.find({
      where: { offer: { id: offerId } },
      relations: ["candidate", "candidate.user"],
      order: { createdAt: "DESC" },
    });
  }

  async updateStatus(
    id: string,
    updateStatusDto: UpdateApplicationStatusDto,
    currentUser: User,
  ): Promise<Application> {
    this.logger.debug("Updating application status", "ApplicationsService.updateStatus", {
      applicationId: id,
      newStatus: updateStatusDto.status,
      userId: currentUser.id,
    });

    const application = await this.findOne(id, currentUser);

    // Seul le recruteur peut changer le statut des candidatures
    const isRecruiter = application.offer.recruiter.user.id === currentUser.id;
    const isAdmin = currentUser.role === UserRole.ADMIN;

    if (!isRecruiter && !isAdmin) {
      throw new ForbiddenException("Only recruiters can update application status");
    }

    application.status = updateStatusDto.status;

    return this.applicationRepository.save(application);
  }

  async remove(id: string, currentUser: User): Promise<void> {
    this.logger.debug("Removing application", "ApplicationsService.remove", {
      applicationId: id,
      userId: currentUser.id,
    });

    const application = await this.findOne(id, currentUser);

    // Seul le propriétaire de la candidature peut la supprimer
    const isOwner = application.candidate.user.id === currentUser.id;
    const isAdmin = currentUser.role === UserRole.ADMIN;

    if (!isOwner && !isAdmin) {
      throw new ForbiddenException("You can only delete your own applications");
    }

    await this.applicationRepository.remove(application);
  }

  async cancel(
    applicationId: string,
    offerId: string,
    message: string,
    currentUser: User,
  ): Promise<Application> {
    this.logger.debug("Cancelling application", "ApplicationsService.cancel", {
      applicationId,
      offerId,
      userId: currentUser.id,
    });

    const application = await this.findOne(applicationId, currentUser);

    // Seul le propriétaire de la candidature peut l'annuler
    const isOwner = application.candidate.user.id === currentUser.id;
    const isAdmin = currentUser.role === UserRole.ADMIN;

    if (!isOwner && !isAdmin) {
      throw new ForbiddenException("You can only cancel your own applications");
    }

    // update conversation status
    const updatedConversation = await this.chatService.updateConversationStatusByCandidate(
      offerId,
      application.candidate.id,
      ConversationStatus.CLOSED_BY_EMPLOYEE,
      message,
    );

    if (!updatedConversation.ok) {
      throw new InternalServerErrorException("Failed to update conversation status");
    }
    application.status = ApplicationStatus.CANCELLED;

    return this.applicationRepository.save(application);
  }
}
