import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  ForbiddenException,
  Get,
  Patch,
  Post,
  Query,
  Request,
  Res,
  UseGuards,
} from "@nestjs/common";
import { AuthenticatedRequest } from "auth/dtos/authenticated-request.dto";
import { JwtAuthGuard } from "auth/guards/jwt-auth.guard";
import { IsOptional, IsString } from "class-validator";
import { Response } from "express";
import { EmailResponseDto } from "./dtos/email-response.dto";
import { UpdatePasswordDto } from "./dtos/update-password.dto";
import { UpdateUserInfoDto } from "./dtos/update-user-info.dto";
import { UpdatePasswordResponseDto } from "./dtos/users-reponse.dto";
import { UsersService } from "./user.service";
import { UserRole } from "./user-role.enum";

// DTO pour confirmation manuelle (token OU code)
class ConfirmEmailDto {
  @IsOptional()
  @IsString()
  token?: string;

  @IsOptional()
  @IsString()
  code?: string;
}

@Controller("users")
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  // 📋 Récupérer mon email courant
  @Get("email")
  @UseGuards(JwtAuthGuard)
  async getEmail(
    @Request() req: AuthenticatedRequest,
    @Res({ passthrough: true }) _res: Response,
  ): Promise<EmailResponseDto> {
    const { correlationId, user } = req;

    console.log(`[${correlationId}] GET /users/email - User: ${user.id}`);

    const data = await this.usersService.getUserEmail(user.id);

    return {
      data,
      meta: {
        correlationId,
        version: "v1",
      },
    };
  }

  // 📨 Demander le changement d'email avec vérification
  @Post("email/verification")
  @UseGuards(JwtAuthGuard)
  async requestEmailChange(
    @Request() req: AuthenticatedRequest,
    @Body() dto: UpdateUserInfoDto,
  ): Promise<{ meta: { correlationId: string; version: string } }> {
    const { correlationId, user } = req;
    console.log(`[${correlationId}] POST /users/email/verification - User: ${user.id}`);

    if (user.role !== UserRole.EMPLOYEE) {
      throw new ForbiddenException("Only employees can change their email");
    }

    if (!dto.email) {
      throw new BadRequestException("Email is required");
    }

    await this.usersService.requestEmailChange(user.id, dto.email);

    return {
      meta: {
        correlationId,
        version: "v1",
      },
    };
  }

  // ✅ Confirmation par lien (GET avec token dans l'URL)
  // Public: pas de guard, accessible depuis l'email
  @Get("email/verify")
  async verifyEmailByLink(
    @Query("token") token: string,
    @Request() req: { correlationId?: string },
    @Res({ passthrough: true }) res: Response,
  ): Promise<{ meta: { correlationId: string; version: string } }> {
    const correlationId = req?.correlationId ?? "n/a";
    console.log(`[${correlationId}] GET /users/email/verify`);

    if (!token) {
      throw new BadRequestException("Missing token");
    }

    try {
      await this.usersService.confirmEmailVerificationToken(token);

      // Optionnel: rediriger vers le front si défini
      if (process.env.WEB_APP_URL) {
        const url = `${process.env.WEB_APP_URL}/email-verified?status=success`;
        // Redirection "douce" + réponse JSON (compatibilité)
        try {
          res.redirect(url);
        } catch {
          // no-op
        }
      }
    } catch (error) {
      // Handle different error cases for better user experience
      if (process.env.WEB_APP_URL) {
        let status = "error";
        let message = "Erreur de vérification";

        if (error instanceof Error && error.message?.includes("already been used")) {
          status = "already-used";
          message = "Lien déjà utilisé - email mis à jour avec succès";
        } else if (error instanceof Error && error.message?.includes("expired")) {
          status = "expired";
          message = "Lien expiré - veuillez faire une nouvelle demande";
        }

        const url = `${process.env.WEB_APP_URL}/email-verified?status=${status}&message=${encodeURIComponent(message)}`;
        try {
          res.redirect(url);
          return {
            meta: {
              correlationId,
              version: "v1",
            },
          };
        } catch {
          // no-op
        }
      }

      // Re-throw the error if no redirect is configured
      throw error;
    }

    return {
      meta: {
        correlationId,
        version: "v1",
      },
    };
  }

  // 🔐 Confirmation manuelle via code ou token (ex: formulaire dans l'app)
  @Post("email/confirm")
  async verifyEmailByCodeOrToken(
    @Body() dto: ConfirmEmailDto,
    @Request() req: { correlationId?: string },
  ): Promise<{ meta: { correlationId: string; version: string } }> {
    const correlationId = req?.correlationId ?? "n/a";
    console.log(`[${correlationId}] POST /users/email/confirm`);

    if (!dto.token && !dto.code) {
      throw new BadRequestException("Provide token or code");
    }

    await this.usersService.confirmEmailVerification(dto);

    return {
      meta: {
        correlationId,
        version: "v1",
      },
    };
  }

  // 🔎 Statut de vérification de mon email
  @Get("email/status")
  @UseGuards(JwtAuthGuard)
  async getEmailVerificationStatus(@Request() req: AuthenticatedRequest): Promise<{
    data: { verified: boolean; email: string };
    meta: { correlationId: string; version: string };
  }> {
    const { correlationId, user } = req;
    console.log(`[${correlationId}] GET /users/email/status - User: ${user.id}`);

    if (user.role !== UserRole.EMPLOYEE) {
      throw new ForbiddenException("Only employees can view their email status");
    }

    const { verified, email } = await this.usersService.getEmailVerificationStatus(user.id);

    return {
      data: { verified, email },
      meta: {
        correlationId,
        version: "v1",
      },
    };
  }

  // 🔄 Mettre à jour le mot de passe
  @Patch("password")
  @UseGuards(JwtAuthGuard)
  async updatePassword(
    @Request() req: AuthenticatedRequest,
    @Body() dto: UpdatePasswordDto,
  ): Promise<UpdatePasswordResponseDto> {
    const { correlationId, user } = req;
    console.log(`[${correlationId}] PATCH /users/password - User: ${user.id}`);

    await this.usersService.updatePassword(user.id, dto.password);

    return {
      meta: {
        correlationId,
        version: "v1",
      },
    };
  }

  // delete user account
  @Delete("delete")
  @UseGuards(JwtAuthGuard)
  async deleteAccount(@Request() req: AuthenticatedRequest): Promise<{
    meta: { correlationId: string; version: string };
  }> {
    const { correlationId, user } = req;
    console.log(`[${correlationId}] DELETE /users/delete - User: ${user.id}`);

    await this.usersService.softDeleteAccount(user.id);

    return {
      meta: {
        correlationId,
        version: "v1",
      },
    };
  }
}
