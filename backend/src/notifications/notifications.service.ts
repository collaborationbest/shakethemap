import { Injectable } from "@nestjs/common";
import { AppLoggerService } from "../_common/logger/app-logger.service";
import { EmailChannel } from "./channels/email.channel";
import { WhatsappChannel } from "./channels/whatsapp.channel";
import { Notification } from "./interfaces/notification.interface";

@Injectable()
export class NotificationService {
  constructor(
    private readonly emailChannel: EmailChannel,
    private readonly whatsappChannel: WhatsappChannel,
    private readonly logger: AppLoggerService,
  ) {}

  async send(to: string, notification: Notification) {
    const channels = notification.via();
    const results = [];

    for (const channel of channels) {
      try {
        if (channel === "email" && notification.toEmail) {
          this.logger.debug("Sending email notification", "NotificationService.send", { to });
          const emailContent = notification.toEmail();
          const result = await this.emailChannel.send(to, emailContent);
          results.push({ channel: "email", success: true, result });
        }

        if (channel === "whatsapp" && notification.toWhatsapp) {
          this.logger.debug("Sending whatsapp notification", "NotificationService.send", { to });
          const whatsappContent = notification.toWhatsapp();
          this.whatsappChannel.send(to, whatsappContent);
          results.push({ channel: "whatsapp", success: true });
        }
      } catch (error) {
        this.logger.error(
          `Failed to send notification via ${channel}`,
          "NotificationService.send",
          error instanceof Error ? error : new Error(String(error)),
          { to, channel },
        );
        results.push({
          channel,
          success: false,
          error: error instanceof Error ? error.message : String(error),
        });
      }
    }

    return results;
  }
}
