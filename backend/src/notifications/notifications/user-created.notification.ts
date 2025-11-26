import { Notification } from "../interfaces/notification.interface";

export class UserCreatedNotification implements Notification {
  constructor(private readonly userName?: string) {}

  via(): string[] {
    return ["email"]; // uniquement par email
  }

  toEmail() {
    const frontendUrl = process.env.FRONTEND_URL || "http://localhost:3000";
    const logoUrl = `${frontendUrl}/logo.svg`;

    return {
      subject: "👋 Bienvenue sur ShakeTheMap !",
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
                        <img src="${logoUrl}" alt="ShakeTheMap" style="width: 150px; height: auto; margin-bottom: 20px;">
                        <h1 style="margin: 0; color: #1D0F02; font-size: 32px; font-weight: bold;">
                          Bienvenue${this.userName ? ` ${this.userName}` : ""} ! 👋
                        </h1>
                      </td>
                    </tr>

                    <!-- Content -->
                    <tr>
                      <td style="padding: 40px 30px;">
                        <p style="margin: 0 0 20px 0; color: #333; font-size: 18px; line-height: 1.6; font-weight: 600;">
                          Merci de nous rejoindre !
                        </p>
                        <p style="margin: 0 0 30px 0; color: #333; font-size: 16px; line-height: 1.6;">
                          Bienvenue sur <strong>ShakeTheMap</strong>, la plateforme qui révolutionne le recrutement et met en relation talents et opportunités.
                        </p>

                        <!-- Features -->
                        <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #FFFBEA; border-radius: 8px; padding: 20px; margin: 30px 0;">
                          <tr>
                            <td>
                              <p style="margin: 0 0 15px 0; color: #1D0F02; font-size: 16px; font-weight: 600;">
                                Vous pouvez maintenant :
                              </p>
                              <table width="100%" cellpadding="0" cellspacing="0">
                                <tr>
                                  <td width="30" valign="top" style="padding: 5px 0;">
                                    <span style="color: #FFED00; font-size: 20px;">🎯</span>
                                  </td>
                                  <td style="padding: 5px 0;">
                                    <p style="margin: 0; color: #333; font-size: 15px; line-height: 1.5;">
                                      <strong>Explorer</strong> les opportunités qui vous correspondent
                                    </p>
                                  </td>
                                </tr>
                                <tr>
                                  <td width="30" valign="top" style="padding: 5px 0;">
                                    <span style="color: #FFED00; font-size: 20px;">⚡</span>
                                  </td>
                                  <td style="padding: 5px 0;">
                                    <p style="margin: 0; color: #333; font-size: 15px; line-height: 1.5;">
                                      <strong>Postuler</strong> en un clic aux offres
                                    </p>
                                  </td>
                                </tr>
                                <tr>
                                  <td width="30" valign="top" style="padding: 5px 0;">
                                    <span style="color: #FFED00; font-size: 20px;">💬</span>
                                  </td>
                                  <td style="padding: 5px 0;">
                                    <p style="margin: 0; color: #333; font-size: 15px; line-height: 1.5;">
                                      <strong>Discuter</strong> directement avec les recruteurs
                                    </p>
                                  </td>
                                </tr>
                              </table>
                            </td>
                          </tr>
                        </table>

                        <!-- CTA Button -->
                        <table width="100%" cellpadding="0" cellspacing="0" style="margin: 30px 0;">
                          <tr>
                            <td align="center">
                              <a href="${frontendUrl}" style="display: inline-block; background-color: #FFED00; color: #1D0F02; padding: 16px 40px; text-decoration: none; border-radius: 8px; font-weight: bold; font-size: 16px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
                                🚀 Découvrir la plateforme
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
                          Vous recevez cet email car vous venez de créer un compte sur ShakeTheMap<br>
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
      textContent: `Bienvenue${this.userName ? ` ${this.userName}` : ""} ! Merci de vous être inscrit sur ShakeTheMap. Vous pouvez maintenant explorer les opportunités qui vous correspondent parfaitement. Rendez-vous sur ${frontendUrl}`,
    };
  }
}
