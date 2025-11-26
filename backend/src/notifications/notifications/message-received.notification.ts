import { Notification } from "../interfaces/notification.interface";

export class MessageReceivedNotification implements Notification {
  constructor(private readonly senderId: string) {}

  via(): string[] {
    return ["email"];
  }

  toEmail() {
    return {
      subject: "Nouveau message reçu",
      htmlContent: `
        <html>
          <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
            <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
              <h1 style="color: #FA3F42;">Nouveau message reçu</h1>
              <p>Vous avez reçu un nouveau message de ${this.senderId}.</p>
            </div>
          </body>
        </html>
      `,
      textContent: `Vous avez reçu un nouveau message de ${this.senderId}.`,
    };
  }

  toWhatsapp() {
    return {
      message: `Vous avez reçu un nouveau message de ${this.senderId}.`,
    };
  }
}
