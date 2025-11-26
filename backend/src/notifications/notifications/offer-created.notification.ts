import { generateOfferUrl } from "../../_common/utils/slug.utils";
import type { Notification } from "../interfaces/notification.interface";

export class OfferCreatedNotification implements Notification {
  constructor(
    private readonly offerId: string,
    private readonly offerTitle?: string,
    private readonly offerLocation?: string,
  ) {}

  via(): string[] {
    return ["email", "whatsapp"];
  }

  toEmail() {
    // Générer l'URL avec le slug du titre
    const offerUrl = this.offerTitle
      ? generateOfferUrl(this.offerTitle, this.offerId)
      : `/offer/${this.offerId}`;

    const fullUrl = `${process.env.FRONTEND_URL || "http://localhost:3000"}${offerUrl}`;
    const logoUrl = `${process.env.FRONTEND_URL || "http://localhost:3000"}/logo.svg`;

    return {
      subject: "🎯 Nouvelle offre disponible sur ShakeTheMap !",
      htmlContent: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
          </head>
          <body style="margin: 0; padding: 0; font-family: 'Arial', 'Helvetica', sans-serif; background-color: #f5f5f5;">
            <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f5f5f5; padding: 40px 0;">
              <tr>
                <td align="center">
                  <!-- Container -->
                  <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">

                    <!-- Header avec logo -->
                    <tr>
                      <td style="background: linear-gradient(135deg, #FFED00 0%, #FFD700 100%); padding: 40px 30px; text-align: center;">
                        <img src="${logoUrl}" alt="ShakeTheMap" style="width: 120px; height: auto; margin-bottom: 20px;">
                        <h1 style="margin: 0; color: #1D0F02; font-size: 28px; font-weight: bold;">
                          Nouvelle offre d'emploi !
                        </h1>
                      </td>
                    </tr>

                    <!-- Content -->
                    <tr>
                      <td style="padding: 40px 30px;">
                        <p style="margin: 0 0 20px 0; color: #333; font-size: 16px; line-height: 1.6;">
                          Bonjour,
                        </p>
                        <p style="margin: 0 0 30px 0; color: #333; font-size: 16px; line-height: 1.6;">
                          Une nouvelle offre qui pourrait vous intéresser vient d'être publiée sur <strong>ShakeTheMap</strong>.
                        </p>

                        ${
                          this.offerTitle
                            ? `
                          <!-- Offer Card -->
                          <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #FFFBEA; border-left: 4px solid #FFED00; border-radius: 8px; margin: 30px 0;">
                            <tr>
                              <td style="padding: 20px;">
                                <h2 style="margin: 0 0 10px 0; color: #1D0F02; font-size: 20px; font-weight: bold;">
                                  ${this.offerTitle}
                                </h2>
                                ${
                                  this.offerLocation
                                    ? `
                                  <p style="margin: 0; color: #666; font-size: 14px;">
                                    📍 ${this.offerLocation}
                                  </p>
                                `
                                    : ""
                                }
                              </td>
                            </tr>
                          </table>
                        `
                            : ""
                        }

                        <!-- CTA Button -->
                        <table width="100%" cellpadding="0" cellspacing="0" style="margin: 30px 0;">
                          <tr>
                            <td align="center">
                              <a href="${fullUrl}" style="display: inline-block; background-color: #FFED00; color: #1D0F02; padding: 16px 40px; text-decoration: none; border-radius: 8px; font-weight: bold; font-size: 16px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
                                🔍 Voir l'offre
                              </a>
                            </td>
                          </tr>
                        </table>

                        <p style="margin: 30px 0 0 0; color: #666; font-size: 14px; line-height: 1.6;">
                          À bientôt,<br>
                          <strong style="color: #1D0F02;">L'équipe ShakeTheMap</strong>
                        </p>
                      </td>
                    </tr>

                    <!-- Footer -->
                    <tr>
                      <td style="background-color: #f9f9f9; padding: 20px 30px; text-align: center; border-top: 1px solid #e0e0e0;">
                        <p style="margin: 0; color: #999; font-size: 12px;">
                          Vous recevez cet email car vous êtes inscrit sur ShakeTheMap<br>
                          © ${new Date().getFullYear()} ShakeTheMap - Tous droits réservés
                        </p>
                      </td>
                    </tr>

                  </table>
                </td>
              </tr>
            </table>
          </body>
        </html>
      `,
      textContent: `Nouvelle offre disponible${this.offerTitle ? ` : ${this.offerTitle}` : ""}${this.offerLocation ? ` à ${this.offerLocation}` : ""}. Consultez l'offre sur ShakeTheMap : ${fullUrl}`,
    };
  }

  toWhatsapp() {
    return {
      message: `Nouvelle offre disponible${this.offerTitle ? ` : ${this.offerTitle}` : ""} ${this.offerLocation ? `à ${this.offerLocation}` : ""}. Voir sur ShakeTheMap !`,
    };
  }
}
