import { HttpService } from "@nestjs/axios";
import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import type { AxiosRequestConfig } from "axios";
import { firstValueFrom } from "rxjs";
import { AppLoggerService } from "../_common/logger/app-logger.service";
import type {
  ContactInfo,
  CreateContactRequest,
  CreateContactResponse,
  EmailRecipient,
  SendEmailRequest,
  SendEmailResponse,
  UpdateContactRequest,
} from "./types/brevo.types";

@Injectable()
export class BrevoService {
  private readonly apiKey: string;
  private readonly baseUrl = "https://api.brevo.com/v3";
  private readonly defaultSender: EmailRecipient;

  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
    private readonly logger: AppLoggerService,
  ) {
    this.apiKey = this.configService.get<string>("BREVO_API_KEY", "");

    if (!this.apiKey) {
      this.logger.warn("BREVO_API_KEY not configured", "BrevoService.constructor");
    }

    // Configure default sender from environment variables
    this.defaultSender = {
      email: this.configService.get<string>(
        "BREVO_SENDER_EMAIL",
        "guillaume.schaffer.pro@gmail.com",
      ),
      name: this.configService.get<string>("BREVO_SENDER_NAME", "ShakeTheMap"),
    };

    this.logger.debug("Brevo service initialized", "BrevoService.constructor", {
      senderEmail: this.defaultSender.email,
      senderName: this.defaultSender.name,
    });
  }

  /**
   * Get the default sender configuration
   */
  getDefaultSender(): EmailRecipient {
    return this.defaultSender;
  }

  private getHeaders(): Record<string, string> {
    return {
      "api-key": this.apiKey,
      "Content-Type": "application/json",
      Accept: "application/json",
    };
  }

  private async makeRequest<T>(
    method: "GET" | "POST" | "PUT" | "DELETE",
    endpoint: string,
    data?: any,
  ): Promise<T> {
    try {
      const config: AxiosRequestConfig = {
        method,
        url: `${this.baseUrl}${endpoint}`,
        headers: this.getHeaders(),
        ...(data && { data }),
      };
      const response = await firstValueFrom(this.httpService.request(config));
      return response.data;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Unknown error";
      const _errorStack = error instanceof Error ? error.stack : undefined;
      this.logger.error(
        `Brevo API error: ${errorMessage}`,
        "BrevoService.makeRequest",
        new Error(errorMessage),
      );

      let apiMessage = errorMessage;
      if (error && typeof error === "object" && "response" in error) {
        const response = (error as any).response;
        apiMessage = response?.data?.message || errorMessage;
      }

      throw new Error(`Brevo API request failed: ${apiMessage}`);
    }
  }

  async sendTransactionalEmail(emailData: SendEmailRequest): Promise<SendEmailResponse> {
    this.logger.debug("Sending transactional email", "BrevoService.sendTransactionalEmail", {
      to: emailData.to.map((t) => t.email),
      subject: emailData.subject,
      hasHtmlContent: !!emailData.htmlContent,
    });
    return this.makeRequest<SendEmailResponse>("POST", "/smtp/email", emailData);
  }

  async createContact(contactData: CreateContactRequest): Promise<CreateContactResponse> {
    this.logger.debug("Creating contact", "BrevoService.createContact", {
      email: contactData.email,
      hasAttributes: !!contactData.attributes,
    });
    return this.makeRequest<CreateContactResponse>("POST", "/contacts", contactData);
  }

  async updateContact(email: string, updateData: UpdateContactRequest): Promise<void> {
    this.logger.debug("Updating contact", "BrevoService.updateContact", {
      email,
    });
    await this.makeRequest("PUT", `/contacts/${encodeURIComponent(email)}`, updateData);
  }

  async getContact(email: string): Promise<ContactInfo> {
    this.logger.debug("Getting contact", "BrevoService.getContact", { email });
    return this.makeRequest<ContactInfo>("GET", `/contacts/${encodeURIComponent(email)}`);
  }

  async deleteContact(email: string): Promise<void> {
    this.logger.debug("Deleting contact", "BrevoService.deleteContact", {
      email,
    });
    await this.makeRequest("DELETE", `/contacts/${encodeURIComponent(email)}`);
  }

  async addContactToList(email: string, listId: number): Promise<void> {
    this.logger.debug("Adding contact to list", "BrevoService.addContactToList", { email, listId });
    await this.makeRequest("POST", `/contacts/lists/${listId}/contacts/add`, {
      emails: [email],
    });
  }

  async removeContactFromList(email: string, listId: number): Promise<void> {
    this.logger.debug("Removing contact from list", "BrevoService.removeContactFromList", {
      email,
      listId,
    });
    await this.makeRequest("POST", `/contacts/lists/${listId}/contacts/remove`, {
      emails: [email],
    });
  }

  async sendWelcomeEmail(email: string, firstName?: string): Promise<SendEmailResponse> {
    this.logger.debug("Sending welcome email", "BrevoService.sendWelcomeEmail", {
      email,
      firstName,
    });

    const frontendUrl = this.configService.get<string>("FRONTEND_URL", "http://localhost:3000");
    const logoUrl = `${frontendUrl}/logo.svg`;

    const emailData: SendEmailRequest = {
      to: [{ email, name: firstName || "" }],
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
                  <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
                    <tr>
                      <td style="background: linear-gradient(135deg, #FFED00 0%, #FFD700 100%); padding: 40px 30px; text-align: center;">
                        <img src="${logoUrl}" alt="ShakeTheMap" style="width: 150px; height: auto; margin-bottom: 20px;">
                        <h1 style="margin: 0; color: #1D0F02; font-size: 32px; font-weight: bold;">
                          Bienvenue${firstName ? ` ${firstName}` : ""} ! 👋
                        </h1>
                      </td>
                    </tr>
                    <tr>
                      <td style="padding: 40px 30px;">
                        <p style="margin: 0 0 20px 0; color: #333; font-size: 18px; line-height: 1.6; font-weight: 600;">
                          Merci de nous rejoindre !
                        </p>
                        <p style="margin: 0 0 30px 0; color: #333; font-size: 16px; line-height: 1.6;">
                          Bienvenue sur <strong>ShakeTheMap</strong>, la plateforme qui révolutionne le recrutement et met en relation talents et opportunités.
                        </p>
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
                    <tr>
                      <td style="background-color: #f9f9f9; padding: 20px 30px; text-align: center; border-top: 1px solid #e0e0e0;">
                        <p style="margin: 0; color: #999; font-size: 12px;">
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
      textContent: `Bienvenue${firstName ? ` ${firstName}` : ""} ! Nous sommes ravis de vous accueillir sur ShakeTheMap. Rendez-vous sur ${frontendUrl}`,
      sender: this.defaultSender,
    };

    return this.sendTransactionalEmail(emailData);
  }

  async sendJobApplicationNotification(
    recruiterEmail: string,
    recruiterName: string,
    candidateName: string,
    jobTitle: string,
  ): Promise<SendEmailResponse> {
    this.logger.debug(
      "Sending job application notification",
      "BrevoService.sendJobApplicationNotification",
      {
        recruiterEmail,
        candidateName,
        jobTitle,
      },
    );

    const frontendUrl = this.configService.get<string>("FRONTEND_URL", "http://localhost:3000");
    const logoUrl = `${frontendUrl}/logo.svg`;

    const emailData: SendEmailRequest = {
      to: [{ email: recruiterEmail, name: recruiterName }],
      subject: `📋 Nouvelle candidature pour ${jobTitle}`,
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
                  <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
                    <tr>
                      <td style="background: linear-gradient(135deg, #FFED00 0%, #FFD700 100%); padding: 40px 30px; text-align: center;">
                        <img src="${logoUrl}" alt="ShakeTheMap" style="width: 120px; height: auto; margin-bottom: 20px;">
                        <h1 style="margin: 0; color: #1D0F02; font-size: 28px; font-weight: bold;">
                          Nouvelle candidature ! 📋
                        </h1>
                      </td>
                    </tr>
                    <tr>
                      <td style="padding: 40px 30px;">
                        <p style="margin: 0 0 20px 0; color: #333; font-size: 16px; line-height: 1.6;">
                          Bonjour <strong>${recruiterName}</strong>,
                        </p>
                        <p style="margin: 0 0 30px 0; color: #333; font-size: 16px; line-height: 1.6;">
                          Bonne nouvelle ! <strong>${candidateName}</strong> vient de postuler pour votre offre.
                        </p>
                        <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #FFFBEA; border-left: 4px solid #FFED00; border-radius: 8px; margin: 30px 0;">
                          <tr>
                            <td style="padding: 20px;">
                              <h2 style="margin: 0 0 10px 0; color: #1D0F02; font-size: 18px; font-weight: bold;">
                                ${jobTitle}
                              </h2>
                              <p style="margin: 0; color: #666; font-size: 14px;">
                                👤 Candidat : <strong>${candidateName}</strong>
                              </p>
                            </td>
                          </tr>
                        </table>
                        <table width="100%" cellpadding="0" cellspacing="0" style="margin: 30px 0;">
                          <tr>
                            <td align="center">
                              <a href="${frontendUrl}/r/dashboard" style="display: inline-block; background-color: #FFED00; color: #1D0F02; padding: 16px 40px; text-decoration: none; border-radius: 8px; font-weight: bold; font-size: 16px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
                                👁️ Consulter le profil
                              </a>
                            </td>
                          </tr>
                        </table>
                        <p style="margin: 30px 0 0 0; color: #666; font-size: 14px; line-height: 1.6;">
                          Bonne journée,<br>
                          <strong style="color: #1D0F02;">L'équipe ShakeTheMap</strong>
                        </p>
                      </td>
                    </tr>
                    <tr>
                      <td style="background-color: #f9f9f9; padding: 20px 30px; text-align: center; border-top: 1px solid #e0e0e0;">
                        <p style="margin: 0; color: #999; font-size: 12px;">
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
      textContent: `Nouvelle candidature de ${candidateName} pour ${jobTitle}. Connectez-vous sur ${frontendUrl}/r/dashboard pour consulter le profil.`,
      sender: this.defaultSender,
    };

    return this.sendTransactionalEmail(emailData);
  }

  async sendTemplateEmail(
    templateId: number,
    to: EmailRecipient[],
    params?: Record<string, any>,
    tags?: string[],
  ): Promise<SendEmailResponse> {
    this.logger.debug("Sending template email", "BrevoService.sendTemplateEmail", {
      templateId,
      to: to.map((t) => t.email),
      hasTags: !!tags,
    });

    const emailData: SendEmailRequest = {
      to,
      templateId,
      sender: this.defaultSender,
      ...(params && { params }),
      ...(tags && { tags }),
    };

    return this.sendTransactionalEmail(emailData);
  }

  async sendPasswordResetEmail(
    email: string,
    resetLink: string,
    firstName?: string,
  ): Promise<SendEmailResponse> {
    this.logger.debug("Sending password reset email", "BrevoService.sendPasswordResetEmail", {
      email,
      hasResetLink: !!resetLink,
    });

    const params = {
      link: resetLink,
    };

    return this.sendTemplateEmail(
      1, // Template ID pour la récupération de mot de passe
      [{ email, name: firstName || "" }],
      params,
      ["password-reset"],
    );
  }

  async sendEmailVerification(
    email: string,
    verificationLink: string,
    _firstName?: string,
  ): Promise<SendEmailResponse> {
    this.logger.debug("Sending email verification", "BrevoService.sendEmailVerification", {
      email,
      hasVerificationLink: !!verificationLink,
    });

    const params = {
      link: verificationLink,
    };

    return this.sendTemplateEmail(
      2, // Template ID pour la vérification d'email (à créer dans Brevo)
      [{ email, name: "coucou" }],
      params,
      ["email-verification"],
    );
  }
}
