// auth.service.ts

import * as crypto from "node:crypto";
import { HttpService } from "@nestjs/axios";
import { BadRequestException, Injectable, Res, UnauthorizedException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { JwtService } from "@nestjs/jwt";
import { UserRole } from "@users/user-role.enum";
import { UserStatus } from "@users/user-status.enum";
import { AxiosResponse } from "axios";
import * as bcrypt from "bcrypt";
import { CandidateService } from "candidates/candidate.service";
import { Response } from "express";
import { UserCreatedNotification } from "notifications/notifications/user-created.notification";
import { NotificationService } from "notifications/notifications.service";
import { RecruiterService } from "recruiters/recruiter.service";
import { firstValueFrom } from "rxjs";
import { BrevoService } from "../brevo/brevo.service";
import { UsersService } from "../users/user.service";
import { UserPublicDto } from "./dtos/auth-response.dto";

interface GoogleTokenResponse {
  access_token: string;
  expires_in: number;
  refresh_token?: string;
  scope: string;
  token_type: string;
  id_token?: string;
}

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private recruiterService: RecruiterService,
    private jwtService: JwtService,
    private configService: ConfigService,
    private http: HttpService,
    private jwt: JwtService,
    private brevoService: BrevoService,
    private candidatesService: CandidateService,
    private notificationService: NotificationService,
  ) {}

  async validateUser(email: string, pass: string): Promise<any> {
    const user = await this.usersService.findByEmail(email);

    if (user && (await bcrypt.compare(pass, user.password))) {
      // biome-ignore lint/correctness/noUnusedVariables: <>
      const { password, ...result } = user;
      return result;
    }

    return null;
  }

  async login(user: any): Promise<{
    user: UserPublicDto;
    access_token: string;
    refresh_token: string;
    expires_in: string;
  }> {
    const payload = {
      id: user.id,
      role: user.role,
    };

    // check if status user pending_delete or deleted
    if ([UserStatus.PENDING_DELETE, UserStatus.DELETED].includes(user.status)) {
      throw new UnauthorizedException("User account has been deleted");
    }

    // Générer l'access token (courte durée)
    const jwtAccessSecret = this.configService.get("JWT_ACCESS_SECRET");
    const jwtAccessExpires = this.configService.get("JWT_ACCESS_EXPIRES_IN", "1d");

    const accessToken = this.jwtService.sign(payload, {
      secret: jwtAccessSecret,
      expiresIn: jwtAccessExpires,
    });

    // Générer le refresh token (longue durée)
    const jwtRefreshSecret = this.configService.get("JWT_REFRESH_SECRET");
    const jwtRefreshExpires = this.configService.get("JWT_REFRESH_EXPIRES_IN", "7d");

    const refreshToken = this.jwtService.sign(payload, {
      secret: jwtRefreshSecret,
      expiresIn: jwtRefreshExpires,
    });

    const result = {
      user: { id: user.id, email: user.email, role: user.role },
      access_token: accessToken,
      refresh_token: refreshToken,
      expires_in: jwtAccessExpires,
    };
    return result;
  }

  async refreshToken(refreshToken: string): Promise<{ access_token: string; expires_in: string }> {
    try {
      // Vérifier le refresh token
      const refreshSecret = this.configService.get("JWT_REFRESH_SECRET");
      if (!refreshSecret) {
        throw new UnauthorizedException("JWT refresh secret not configured");
      }

      const payload = this.jwtService.verify(refreshToken, {
        secret: refreshSecret,
      });

      // Vérifier que l'utilisateur existe toujours
      const user = await this.usersService.findById(payload.sub);
      if (!user) {
        throw new UnauthorizedException("User not found");
      }

      // Générer un nouveau access token
      const accessSecret = this.configService.get<string>("JWT_ACCESS_SECRET");
      if (!accessSecret) {
        throw new UnauthorizedException("JWT access secret not configured");
      }

      const newPayload = {
        id: user.id,
        role: user.role,
      };
      const accessExpiresIn = this.configService.get<string>("JWT_ACCESS_EXPIRES_IN") ?? "1d";
      const newAccessToken = this.jwtService.sign(newPayload, {
        secret: accessSecret,
        expiresIn: accessExpiresIn,
      });

      return {
        access_token: newAccessToken,
        expires_in: accessExpiresIn,
      };
    } catch (_error) {
      throw new UnauthorizedException("Invalid refresh token");
    }
  }

  async validateAccessToken(token: string) {
    try {
      const secret = this.configService.get("JWT_ACCESS_SECRET");
      if (!secret) {
        throw new UnauthorizedException("JWT secret not configured");
      }

      const payload = this.jwtService.verify(token, {
        secret: secret,
      });
      return payload;
    } catch (_error) {
      throw new UnauthorizedException("Invalid access token");
    }
  }

  async registerPro(input: {
    companyName: string;
    email: string;
    password: string;
    acceptTerms: boolean;
  }) {
    console.log("🔷 [registerPro] Starting registration for:", input.email);

    const userData = {
      email: input.email,
      emailVerified: false,
      password: input.password,
      role: UserRole.PRO,
    };

    // Vérifier si l'utilisateur existe déjà
    const existingUser = await this.usersService.findByEmail(userData.email);
    if (existingUser) {
      throw new BadRequestException(
        "Un compte avec cette adresse email existe déjà. Essayez de vous connecter ou utilisez une autre adresse.",
      );
    }

    // Créer un nouvel utilisateur avec toutes les informations
    const newUser = await this.usersService.create(userData);

    if (!newUser) {
      throw new BadRequestException("La création de l utilisateur pro a échoué");
    }

    console.log("🔷 [registerPro] New user created:", {
      id: newUser.id,
      email: newUser.email,
      role: newUser.role,
    });

    const profileData = {
      user: newUser,
      companyName: input.companyName,
    };
    // pendant la première étape register, on fait juste la création de candidate (sans définir butcher, etc)
    const newRecruiter = await this.recruiterService.create(profileData);

    await this.usersService.update(newUser.id, { recruiter: newRecruiter });

    console.log("🔷 [registerPro] About to call login with user:", {
      id: newUser.id,
      email: newUser.email,
      role: newUser.role,
    });

    const notification = new UserCreatedNotification(newUser.name);
    await newUser.notify(this.notificationService, notification);

    // Générer les tokens pour le nouvel utilisateur
    const result = await this.login(newUser);
    return result;
  }

  async register(
    userData: {
      email: string;
      password: string;
      firstName: string;
      lastName: string;
    },
    @Res({ passthrough: true }) _res: Response,
  ) {
    // Vérifier si l'utilisateur existe déjà
    const existingUser = await this.usersService.findByEmail(userData.email);
    if (existingUser) {
      throw new BadRequestException(
        "Un compte avec cette adresse email existe déjà. Essayez de vous connecter ou utilisez une autre adresse.",
      );
    }

    const userWithRole = { ...userData, role: UserRole.EMPLOYEE };
    // Créer un nouvel utilisateur avec toutes les informations
    const newUser = await this.usersService.create(userWithRole);

    if (!newUser) {
      throw new BadRequestException("La création de l utilisateur a échoué");
    }

    const newProfile = await this.candidatesService.create({
      user: newUser,
      firstName: userData.firstName,
      lastName: userData.lastName,
    });

    // update user with candidate id
    await this.usersService.update(newUser.id, { candidate: newProfile });

    // Générer les tokens pour le nouvel utilisateur
    const result = await this.login(newUser);
    return result;
  }

  async loginWithGoogle(code: string): Promise<{
    accessToken: string;
    refreshToken: string;
    firstConnection: boolean;
  }> {
    const clientId = this.configService.get("GOOGLE_CLIENT_ID");
    const clientSecret = this.configService.get("GOOGLE_CLIENT_SECRET");
    const redirectUri = `${this.configService.get("API_URL")}/auth/callback/google`;

    if (!clientId || !clientSecret) {
      throw new Error("Google OAuth credentials not configured");
    }

    const tokenResponse: AxiosResponse<GoogleTokenResponse> = await firstValueFrom(
      this.http.post<GoogleTokenResponse>("https://oauth2.googleapis.com/token", null, {
        params: {
          code,
          client_id: clientId,
          client_secret: clientSecret,
          redirect_uri: redirectUri,
          grant_type: "authorization_code",
        },
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      }),
    );

    const { access_token } = tokenResponse.data;

    interface GoogleUserInfo {
      email: string;
      name: string;
      sub: string; // c’est l’équivalent de "user id" chez Google
      picture?: string;
      given_name?: string;
      last_name?: string;
    }

    const userInfoResponse: AxiosResponse<GoogleUserInfo> = await firstValueFrom(
      this.http.get<GoogleUserInfo>("https://www.googleapis.com/oauth2/v3/userinfo", {
        headers: {
          Authorization: `Bearer ${access_token}`,
        },
      }),
    );

    const { email, picture, given_name, last_name, sub: googleId } = userInfoResponse.data;

    let user = await this.usersService.findByEmail(email);

    // Si l'utilisateur existe déjà, tu peux court-circuiter ici si tu veux
    if (user) {
      const payload = { id: user.id, role: user.role };
      const jwtAccessSecret = this.configService.get("JWT_ACCESS_SECRET");
      const jwtRefreshSecret = this.configService.get("JWT_REFRESH_SECRET");
      const accessToken = this.jwt.sign(payload, {
        secret: jwtAccessSecret,
        expiresIn: "1d",
      });
      const refreshToken = this.jwt.sign(payload, {
        secret: jwtRefreshSecret,
        expiresIn: "7d",
      });
      const firstConnection = false;

      return { accessToken, refreshToken, firstConnection };
    }

    // Create new user with Google data
    try {
      user = await this.usersService.createWithGoogle({
        email,
        googleId,
      });

      const profile = await this.candidatesService.create({
        user: user,
        firstName: given_name,
        lastName: last_name,
        picture: picture,
      });

      if (!profile) {
        throw new Error("Failed to create user profile");
      }

      // Generate tokens for new user
      const payload = { id: user.id, role: user.role };
      const jwtAccessSecret = this.configService.get("JWT_ACCESS_SECRET");
      const jwtRefreshSecret = this.configService.get("JWT_REFRESH_SECRET");

      const accessToken = this.jwt.sign(payload, {
        secret: jwtAccessSecret,
        expiresIn: "1d",
      });

      const refreshToken = this.jwt.sign(payload, {
        secret: jwtRefreshSecret,
        expiresIn: "7d",
      });

      return { accessToken, refreshToken, firstConnection: true };
    } catch (error) {
      console.error("Google authentication error:", error);
      throw new UnauthorizedException("Failed to create account with Google");
    }
  }

  async forgotPassword(email: string): Promise<{ message: string }> {
    const user = await this.usersService.findByEmail(email);

    if (!user) {
      return {
        message: "Si l'email existe, un lien de récupération a été envoyé!",
      };
    }
    const resetToken = crypto.randomBytes(32).toString("hex");
    const resetTokenExpiry = new Date(Date.now() + 15 * 60 * 1000); // 15 minutes
    await this.usersService.updateResetToken(user.id, resetToken, resetTokenExpiry);
    const frontendUrl = this.configService.get("FRONTEND_URL");
    const resetLink = `${frontendUrl}/reset-password?token=${resetToken}`;
    try {
      await this.brevoService.sendPasswordResetEmail(email, resetLink);
    } catch (error) {
      console.error("Erreur lors de l'envoi de l'email:", error);
    }
    return {
      message: "Si l'email existe, un lien de récupération a été envoyé.",
    };
  }

  async resetPassword(token: string, newPassword: string): Promise<{ message: string }> {
    const user = await this.usersService.findByResetToken(token);
    if (!user || !user.resetTokenExpiry || user.resetTokenExpiry < new Date()) {
      throw new UnauthorizedException("Token invalide ou expiré");
    }
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    await this.usersService.updatePassword(user.id, hashedPassword);
    await this.usersService.clearResetToken(user.id);
    return { message: "Mot de passe réinitialisé avec succès" };
  }

  async checkProfileComplete(userId: string): Promise<boolean> {
    const correlationId = crypto.randomUUID();

    try {
      // Récupérer l'utilisateur pour connaître son rôle
      const user = await this.usersService.findById(userId);

      if (!user) {
        return false;
      }

      // Déléguer la vérification au service de profil selon le rôle
      if (user.role === UserRole.EMPLOYEE) {
        const isComplete = await this.candidatesService.isComplete(userId);
        return isComplete;
      } else if (user.role === UserRole.PRO) {
        const isComplete = true;
        return isComplete;
      }

      return false;
    } catch (error) {
      console.error(`[${correlationId}] Error checking profile completion:`, error);
      return false;
    }
  }

  async updatePassword(
    userId: string,
    currentPassword: string,
    newPassword: string,
  ): Promise<{ message: string }> {
    const user = await this.usersService.findById(userId);
    if (!user) {
      throw new UnauthorizedException("User not found");
    }

    const isPasswordMatching = await bcrypt.compare(currentPassword, user.password);
    if (!isPasswordMatching) {
      throw new BadRequestException("Incorrect current password");
    }

    await this.usersService.updatePassword(userId, newPassword);

    return { message: "Password updated successfully" };
  }
}
