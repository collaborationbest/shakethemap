import { Body, Controller, Headers, HttpCode, HttpStatus, Post } from "@nestjs/common";
import { Public } from "../_common/decorators/public.decorator";
import { UsersService } from "../users/user.service";
import { NotificationResponseDto } from "./dtos/notification-response.dto";
import { TestUserNotificationDto } from "./dtos/test-user-notification.dto";
import { UserCreatedNotification } from "./notifications/user-created.notification";
import { NotificationService } from "./notifications.service";

@Controller("notifications")
export class NotificationsController {
  constructor(
    private readonly notificationService: NotificationService,
    private readonly usersService: UsersService,
  ) {}

  /**
   * Route de test pour envoyer une notification de création d'utilisateur
   * Utilise la méthode user.notify() pour tester le pattern de notification
   * @param testDto - Données de test contenant l'email du destinataire
   * @param correlationId - ID de corrélation pour le traçage
   * @returns Confirmation d'envoi de la notification
   */
  @Public()
  @Post("test/user-created")
  @HttpCode(HttpStatus.OK)
  async testUserCreatedNotification(
    @Body() testDto: TestUserNotificationDto,
    @Headers("x-correlation-id") correlationId?: string,
  ): Promise<NotificationResponseDto> {
    try {
      // Récupérer l'utilisateur par email avec ses relations
      const user = await this.usersService.findByEmail(testDto.email, ["candidate", "recruiter"]);

      if (!user) {
        return {
          error: {
            code: "USER_NOT_FOUND",
            message: `Aucun utilisateur trouvé avec l'email ${testDto.email}`,
            details: "Assurez-vous que l'utilisateur existe dans la base de données",
          },
          meta: {
            correlationId: correlationId || "no-correlation-id",
            version: "1.0",
          },
        };
      }

      // Créer la notification avec le nom de l'utilisateur
      const notification = new UserCreatedNotification(user.name);

      // Utiliser user.notify() pour envoyer la notification
      await user.notify(this.notificationService, notification);

      // Retourner la réponse de succès
      return {
        data: {
          sent: true,
          recipient: user.email,
          channels: notification.via(),
          message: `Notification envoyée avec succès à ${user.name || user.email} via user.notify()`,
        },
        meta: {
          correlationId: correlationId || "no-correlation-id",
          version: "1.0",
        },
      };
    } catch (error) {
      return {
        error: {
          code: "NOTIFICATION_SEND_ERROR",
          message: "Erreur lors de l'envoi de la notification",
          details: error instanceof Error ? error.message : String(error),
        },
        meta: {
          correlationId: correlationId || "no-correlation-id",
          version: "1.0",
        },
      };
    }
  }
}
