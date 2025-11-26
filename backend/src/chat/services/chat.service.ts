/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { ConversationMessageListResponseDto } from "@chat/dtos/conversation-message-list-response.dto";
import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { UsersService } from "@users/user.service";
import { MessageReceivedNotification } from "notifications/notifications/message-received.notification";
import { NotificationService } from "notifications/notifications.service";
import { Repository } from "typeorm";
import { AppLoggerService } from "../../_common/logger/app-logger.service";
import { generateOfferUrl } from "../../_common/utils/slug.utils";
import { Offer } from "../../offers/offer.entity";
import { ConversationListResponseDto } from "../dtos/conversation-list-response.dto";
import { ConversationResponseDto } from "../dtos/conversation-response.dto";
import { SendMessageDto } from "../dtos/send-message.dto";
import { SendMessageResponseDto } from "../dtos/send-message-response.dto";
import { Conversation } from "../entities/conversation.entity";
import { ConversationStatus } from "../entities/conversation-status.enum";
import { Message } from "../entities/message.entity";
import { MessageMapper } from "./mappers/message.mapper";

@Injectable()
export class ChatService {
  constructor(
    @InjectRepository(Conversation) readonly convRepo: Repository<Conversation>,
    @InjectRepository(Message) readonly messageRepo: Repository<Message>,
    @InjectRepository(Offer) readonly offerRepo: Repository<Offer>,
    private readonly logger: AppLoggerService,
    private readonly usersService: UsersService,
    private readonly messageMapper: MessageMapper,
    private readonly notificationService: NotificationService,
  ) {}

  async createConversation(currentUserId: string, offerId: string, firstMessage: string) {
    // Récupérer l'utilisateur actuel et l'offre
    const currentUser = await this.usersService.findById(currentUserId);

    const offer = await this.offerRepo.findOneOrFail({
      where: { id: offerId },
      relations: ["recruiter", "recruiter.user"],
    });

    // Seul un candidate peut créer une conversation pour une offre
    if (currentUser!.role !== "employee" || !currentUser!.candidate) {
      throw new BadRequestException(
        "Seuls les candidats peuvent créer des conversations pour les offres",
      );
    }

    // Vérifier si une conversation existe déjà
    const existing = await this.convRepo.findOne({
      where: {
        candidate: { user: { id: currentUser.id } },
        offer: { id: offer.id },
      },
    });

    if (existing) return existing;

    // Créer la nouvelle conversation
    const conversation = this.convRepo.create({
      candidate: currentUser.candidate,
      offer: offer,
    });
    await this.convRepo.save(conversation);

    // Envoyer le premier message
    const m = this.messageRepo.create({
      conversation: conversation,
      sender: currentUser,
      content: firstMessage,
      readBy: [currentUser],
    });

    await this.messageRepo.save(m);

    return conversation;
  }

  async sendMessage(
    conversationId: string,
    currentUserId: string,
    dto: SendMessageDto,
  ): Promise<SendMessageResponseDto> {
    this.logger.debug("Sending message", "ChatService.sendMessage", {
      userId: currentUserId,
      conversationId: conversationId,
    });

    const conv = await this.convRepo.findOne({
      where: { id: conversationId },
      relations: ["candidate.user", "offer.recruiter.user"],
    });

    if (!conv) throw new NotFoundException("Conversation introuvable.");

    const isParticipant =
      conv.candidate.user.id === currentUserId || conv.offer.recruiter.user.id === currentUserId;

    if (!isParticipant) {
      throw new ForbiddenException(
        "Vous n'êtes pas autorisé à envoyer un message dans cette conversation.",
      );
    }

    // Vérifier que la conversation est ouverte pour envoyer des messages
    // Exception : permettre le premier message dans une conversation en attente d'approbation
    const messageCount = await this.messageRepo.count({
      where: { conversation: { id: conversationId } },
    });

    const isFirstMessage = messageCount === 0;
    const canSendMessage =
      conv.status === ConversationStatus.OPEN ||
      (conv.status === ConversationStatus.WAITING_FOR_PRO_APPROVAL && isFirstMessage);

    if (!canSendMessage) {
      throw new ForbiddenException(
        "Impossible d'envoyer un message dans une conversation fermée ou en attente d'approbation.",
      );
    }

    const sender = await this.usersService.findById(currentUserId);
    if (!sender) throw new NotFoundException("Sender not found");

    const newMessage = this.messageRepo.create({
      conversation: conv,
      sender: sender,
      content: dto.content,
      readBy: [sender],
    });

    // update updatedAt of conversation
    conv.updatedAt = new Date();
    await this.convRepo.save(conv);

    await this.messageRepo.save(newMessage);

    if (conv.candidate.user.id !== currentUserId) {
      console.log("sending notification to candidate");
      const notification = new MessageReceivedNotification(
        `${conv.candidate.firstName} ${conv.candidate.lastName}`,
      );
      await conv.candidate.user.notify(this.notificationService, notification);
    }
    if (conv.offer.recruiter.user.id !== currentUserId) {
      console.log("sending notification to recruiter");
      const notification = new MessageReceivedNotification(conv.offer.recruiter.companyName || "");
      await conv.offer.recruiter.user.notify(this.notificationService, notification);
    }
    return this.messageMapper.toSendMessageResponseDto(newMessage);
  }

  async getMessages(
    conversationId: string,
    currentUserId: string,
  ): Promise<ConversationMessageListResponseDto> {
    this.logger.debug("Getting messages", "ChatService.getMessages", {
      conversationId,
      userId: currentUserId,
    });

    const conv = await this.convRepo.findOne({
      where: { id: conversationId },
      relations: ["candidate.user", "offer.recruiter.user"],
    });

    if (!conv) throw new NotFoundException("Conversation non trouvée.");

    const isParticipant =
      conv.candidate.user.id === currentUserId || conv.offer.recruiter.user.id === currentUserId;

    if (!isParticipant) {
      throw new ForbiddenException("Accès non autorisé à cette conversation.");
    }

    const messages = await this.messageRepo.find({
      where: { conversation: { id: conversationId } },
      order: { createdAt: "ASC" },
      relations: ["sender", "sender.candidate", "sender.recruiter", "readBy"],
    });

    return {
      messages: messages.map((msg) => ({
        content: msg.content,
        senderId: msg.sender.id,
        conversationId: conversationId, // Utiliser directement conversationId au lieu de msg.conversation.id
        createdAt: msg.createdAt,
        updatedAt: msg.updatedAt,
        readBy: msg.readBy ? msg.readBy.map((user) => user.id) : [],
        type: msg.type,
      })),
    };
  }

  async updateConversationStatus(
    conversationId: string,
    status: ConversationStatus,
    userId: string,
  ) {
    this.logger.debug("Updating conversation status", "ChatService.updateConversationStatus", {
      conversationId,
      newStatus: status,
      userId,
    });

    // Récupérer la conversation avec relations
    const conversation = await this.convRepo.findOne({
      where: { id: conversationId },
      relations: ["candidate.user", "offer.recruiter.user"],
    });

    if (!conversation) {
      throw new NotFoundException("Conversation introuvable.");
    }

    // Vérifier que l'utilisateur est le recruteur de cette offre
    const isRecruiter = conversation.offer.recruiter.user.id === userId;
    if (!isRecruiter) {
      throw new ForbiddenException("Vous n'êtes pas autorisé à modifier cette conversation.");
    }

    // Valider les transitions de statut autorisées
    const currentStatus = conversation.status;
    const validTransitions: Record<ConversationStatus, ConversationStatus[]> = {
      [ConversationStatus.WAITING_FOR_PRO_APPROVAL]: [
        ConversationStatus.OPEN,
        ConversationStatus.CLOSED_BY_PRO,
      ],
      [ConversationStatus.OPEN]: [ConversationStatus.CLOSED_BY_PRO],
      [ConversationStatus.CLOSED_BY_PRO]: [], // Aucune transition possible depuis fermé
      [ConversationStatus.CLOSED_BY_EMPLOYEE]: [], // Aucune transition possible depuis fermé
    };

    if (!validTransitions[currentStatus]?.includes(status)) {
      throw new BadRequestException(
        `Transition de statut invalide. Impossible de passer de "${currentStatus}" à "${status}".`,
      );
    }

    // Mettre à jour le statut
    conversation.status = status;
    const updatedConversation = await this.convRepo.save(conversation);

    return {
      id: updatedConversation.id,
      status: updatedConversation.status,
      message: `Conversation ${
        status === ConversationStatus.OPEN
          ? "approuvée"
          : status === ConversationStatus.CLOSED_BY_PRO
            ? "fermée"
            : "mise à jour"
      }`,
    };
  }

  async getConversationList(currentUserId: string): Promise<ConversationListResponseDto> {
    const conversations = await this.convRepo.find({
      where: [
        { candidate: { user: { id: currentUserId } } },
        { offer: { recruiter: { user: { id: currentUserId } } } },
      ],
      relations: ["candidate.user", "offer", "offer.recruiter.user", "messages", "messages.readBy"],
      order: { updatedAt: "DESC" },
    });

    if (!conversations) throw new NotFoundException("Conversation non trouvée.");

    const user = await this.usersService.findById(currentUserId);
    if (!user) throw new NotFoundException("User not found");

    const items: ConversationResponseDto[] = await Promise.all(
      conversations.map(async (conversation) => {
        const userCandidate = await this.usersService.getUserSummary(
          conversation.candidate.user.id,
        );
        const userPro = await this.usersService.getUserSummary(
          conversation.offer.recruiter.user.id,
        );

        const lastMessage =
          conversation.messages.length > 0
            ? conversation.messages.reduce((latest, msg) =>
                latest.createdAt > msg.createdAt ? latest : msg,
              )
            : undefined;

        const lastMessageDto = lastMessage
          ? ({
              id: lastMessage.id,
              sender: {
                id: lastMessage.sender.id,
                createdAt: lastMessage.sender.createdAt,
              },
              content: lastMessage.content,
              readBy: (lastMessage.readBy || []).map((u) => ({
                id: u.id,
                createdAt: u.createdAt,
              })),
              createdAt: lastMessage.createdAt,
              type: lastMessage.type,
              updatedAt: lastMessage.updatedAt,
            } as any)
          : undefined;

        const unreadCount = conversation.messages.filter(
          (msg) =>
            msg.sender.id !== currentUserId &&
            !msg.readBy?.some((readUser) => readUser.id === currentUserId),
        ).length;

        return {
          id: conversation.id,
          participants: [userCandidate, userPro],
          ...(lastMessageDto && { lastMessage: lastMessageDto }),
          unreadCount,
          updatedAt: conversation.updatedAt,
          createdAt: conversation.createdAt,
          status: conversation.status,
          jobOfferId: conversation.offer.id,
          jobOfferUrl: generateOfferUrl(conversation.offer.title, conversation.offer.id),
        };
      }),
    );

    return {
      conversations: items,
    };
  }

  async getConversation(
    conversationId: string,
    currentUserId: string,
    markAsRead: boolean = true,
  ): Promise<ConversationResponseDto> {
    const conversation = await this.convRepo.findOne({
      where: { id: conversationId },
      relations: ["candidate.user", "offer.recruiter.user", "messages", "messages.readBy"],
    });
    if (!conversation) throw new NotFoundException("Conversation non trouvée.");
    const user = await this.usersService.findById(currentUserId);
    if (!user) throw new NotFoundException("User not found");
    const userCandidate = await this.usersService.getUserSummary(conversation.candidate.user.id);
    const userPro = await this.usersService.getUserSummary(conversation.offer.recruiter.user.id);

    // Trouver tous les messages non lus par cet utilisateur (sauf ses propres messages)
    const unreadMessages = conversation.messages.filter(
      (msg) => msg.sender.id !== user.id && !msg.readBy.some((readUser) => readUser.id === user.id),
    );

    // Marquer automatiquement les messages comme lus
    for (const message of unreadMessages) {
      if (!message.readBy) {
        message.readBy = [];
      }
      message.readBy.push(user);
      if (markAsRead) {
        await this.messageRepo.save(message);
      }
    }

    // Après marquage, le unreadCount sera 0
    const unreadCount = 0;

    // Récupérer le dernier message
    const lastMessage =
      conversation.messages.length > 0
        ? conversation.messages[conversation.messages.length - 1]
        : undefined;

    return {
      id: conversation.id,
      participants: [userCandidate, userPro],
      ...(lastMessage && { lastMessage }),
      unreadCount: unreadCount,
      updatedAt: conversation.updatedAt,
      createdAt: conversation.createdAt,
      status: conversation.status,
      jobOfferId: conversation.offer.id,
      jobOfferUrl: generateOfferUrl(conversation.offer.title, conversation.offer.id),
    };
  }

  async updateConversationStatusByCandidate(
    offerId: string,
    candidateId: string,
    status: ConversationStatus,
    message: string,
  ): Promise<{ ok: boolean }> {
    const conversation = await this.convRepo.findOne({
      where: {
        offer: { id: offerId },
        candidate: { id: candidateId },
      },
      relations: ["candidate", "candidate.user", "offer"],
    });
    if (!conversation) throw new NotFoundException("Conversation non trouvée.");
    if (conversation.candidate.id !== candidateId)
      throw new ForbiddenException("You can only update your own conversation");

    // send last message
    const lastMessage = this.messageRepo.create({
      conversation: conversation,
      sender: conversation.candidate.user,
      content: message,
      readBy: [conversation.candidate.user],
    });
    await this.messageRepo.save(lastMessage);

    // update status conversation
    conversation.status = status;
    await this.convRepo.save(conversation);

    return { ok: true };
  }
}
