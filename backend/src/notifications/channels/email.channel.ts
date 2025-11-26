import { Injectable } from "@nestjs/common";
import { AppLoggerService } from "../../_common/logger/app-logger.service";
import { BrevoService } from "../../brevo/brevo.service";

@Injectable()
export class EmailChannel {
  constructor(
    private readonly brevoService: BrevoService,
    private readonly logger: AppLoggerService,
  ) {}

  async send(to: string, content: { subject: string; htmlContent: string; textContent?: string }) {
    try {
      this.logger.debug("Sending email via EmailChannel", "EmailChannel.send", {
        to,
        subject: content.subject,
      });

      const response = await this.brevoService.sendTransactionalEmail({
        to: [{ email: to }],
        subject: content.subject,
        htmlContent: content.htmlContent,
        textContent: content.textContent,
        sender: this.brevoService.getDefaultSender(),
        tags: ["notification"],
      });

      this.logger.info("Email sent successfully", "EmailChannel.send", {
        to,
        messageId: response.messageId,
      });

      return response;
    } catch (error) {
      this.logger.error(
        "Failed to send email",
        "EmailChannel.send",
        error instanceof Error ? error : new Error(String(error)),
        { to, subject: content.subject },
      );
      throw error;
    }
  }
}
