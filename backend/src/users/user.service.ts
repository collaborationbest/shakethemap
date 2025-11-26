import * as crypto from "node:crypto";
import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { BaseService } from "_common/base/base.service";
import * as bcrypt from "bcrypt";
import { DataSource, type Repository } from "typeorm";
import { BrevoService } from "../brevo/brevo.service";
import type { UserSummaryResponseDto } from "./dtos/user-summary-response.dto";
import { EmailChangeRequest, EmailChangeStatus } from "./entities/email-change-request.entity";
import { User } from "./entities/user.entity";
import { UserRole } from "./user-role.enum";
import { UserStatus } from "./user-status.enum";

@Injectable()
export class UsersService extends BaseService<User> {
  constructor(
    private dataSource: DataSource,

    @InjectRepository(User) readonly userRepo: Repository<User>,

    @InjectRepository(EmailChangeRequest)
    readonly emailChangeRequestRepo: Repository<EmailChangeRequest>,

    private readonly brevoService: BrevoService,
  ) {
    super(userRepo);
  }

  async findByEmail(email: string, relations?: string[]): Promise<User | null> {
    return this.userRepo.findOne({
      where: { email },
      ...(relations && { relations }),
    });
  }

  async create(userData: {
    email: string;
    password: string;
    role: UserRole;
    firstName?: string;
    lastName?: string;
    phone?: string;
    birthDate?: string;
  }): Promise<User | null> {
    const { email, password, role } = userData;

    if (![UserRole.EMPLOYEE, UserRole.PRO].includes(role)) {
      console.log("Invalid role, throwing error");
      throw new BadRequestException("Rôle invalide");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const user = this.userRepo.create({
        email,
        password: hashedPassword,
        role,
      });
      const savedUser = await queryRunner.manager.save(user);

      await queryRunner.commitTransaction();

      // Recharger avec relations (hors transaction)

      return savedUser;
    } catch (err) {
      console.log("Error during user creation:", err);
      await queryRunner.rollbackTransaction();
      throw err;
    } finally {
      await queryRunner.release();
    }
  }

  async findById(id: string) {
    return this.userRepo.findOneOrFail({
      where: { id },
      relations: ["candidate", "recruiter", "candidate"],
    });
  }

  async findByUserId(userId: string) {
    return this.userRepo.findOne({
      where: { id: userId },
      relations: ["candidate", "recruiter", "candidate"],
    });
  }

  async getAll() {
    return this.userRepo.find({ relations: ["candidate", "recruiter", "candidate"] });
  }

  async createWithGoogle(data: { email: string; googleId: string }) {
    const user = this.userRepo.create({
      email: data.email,
      role: UserRole.EMPLOYEE,
    });

    return await this.userRepo.save(user);
  }

  // 📋 Récupérer l'email de l'utilisateur
  async getUserEmail(userId: string): Promise<{ email: string; verified?: boolean }> {
    const user = await this.userRepo.findOne({
      where: { id: userId },
      select: ["email", "emailVerified"],
    });

    if (!user) {
      throw new NotFoundException("User not found");
    }

    return {
      email: user.email,
      verified: user.emailVerified || false,
    };
  }

  async updateResetToken(userId: string, resetToken: string, expiry: Date): Promise<void> {
    await this.userRepo.update(userId, {
      resetToken,
      resetTokenExpiry: expiry,
    });
  }

  async findByResetToken(token: string): Promise<User | null> {
    return this.userRepo.findOne({
      where: { resetToken: token },
    });
  }

  async updatePassword(
    userId: string,
    newPassword: string,
    currentPassword?: string,
  ): Promise<void> {
    const user = await this.userRepo.findOne({ where: { id: userId } });
    if (!user) {
      throw new NotFoundException("User not found");
    }

    // Si un mot de passe actuel est fourni, le vérifier
    if (currentPassword && user.password) {
      const isValidPassword = await bcrypt.compare(currentPassword, user.password);
      if (!isValidPassword) {
        throw new BadRequestException("Current password is incorrect");
      }
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    await this.userRepo.update(userId, {
      password: hashedPassword,
    });
  }

  async clearResetToken(userId: string): Promise<void> {
    await this.userRepo
      .createQueryBuilder()
      .update(User)
      .set({
        resetToken: () => "NULL",
        resetTokenExpiry: () => "NULL",
      })
      .where("id = :id", { id: userId })
      .execute();
  }

  // 📨 Demander le changement d'email avec vérification
  async requestEmailChange(
    userId: string,
    newEmail: string,
    role: UserRole = UserRole.EMPLOYEE,
  ): Promise<void> {
    const user = await this.userRepo.findOne({ where: { id: userId } });
    if (!user) {
      throw new NotFoundException("User not found");
    }

    // Normaliser l'email
    const normalizedEmail = newEmail.toLowerCase().trim();

    // Vérifier si l'email est déjà utilisé par un autre utilisateur
    const existingUser = await this.userRepo.findOne({
      where: { email: normalizedEmail },
    });

    if (existingUser && existingUser.id !== userId) {
      throw new ConflictException("Email is already in use");
    }

    // Si c'est le même email, rien à faire
    if (normalizedEmail === user.email) {
      return;
    }

    // Invalider toutes les demandes de changement d'email en cours pour cet utilisateur
    await this.emailChangeRequestRepo.update(
      { userId, status: EmailChangeStatus.PENDING },
      { status: EmailChangeStatus.CANCELED },
    );

    // Générer un token de vérification pour le changement d'email
    const verificationToken = crypto.randomBytes(32).toString("hex");
    const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24h

    // Hasher le token avant de le stocker
    const hashedToken = crypto.createHash("sha256").update(verificationToken).digest("hex");

    // Créer une nouvelle demande de changement d'email
    const emailChangeRequest = this.emailChangeRequestRepo.create({
      userId,
      user,
      newEmail: normalizedEmail,
      tokenHash: hashedToken,
      expiresAt,
      status: EmailChangeStatus.PENDING,
    });

    await this.emailChangeRequestRepo.save(emailChangeRequest);

    // Envoyer l'email de vérification au nouvel email
    await this.sendEmailChangeVerification(normalizedEmail, verificationToken, role);

    // Optionnel: Envoyer une notification à l'ancien email
    await this.sendEmailChangeNotification(user.email, normalizedEmail);
  }

  // 📧 Envoyer l'email de vérification pour changement d'email
  private async sendEmailChangeVerification(
    email: string,
    token: string,
    role: UserRole,
  ): Promise<void> {
    let verificationUrl = "";
    if (role === UserRole.PRO) {
      verificationUrl = `${process.env.NEXT_PUBLIC_FRONTEND_URL}/r/verify-email?token=${token}`;
    } else {
      verificationUrl = `${process.env.NEXT_PUBLIC_FRONTEND_URL}/verify-email?token=${token}`;
    }

    try {
      await this.brevoService.sendEmailVerification(email, verificationUrl);
    } catch (error) {
      console.error("Failed to send email change verification:", error);
      throw new BadRequestException("Failed to send email change verification");
    }
  }

  // 📧 Envoyer notification à l'ancien email
  private async sendEmailChangeNotification(oldEmail: string, newEmail: string): Promise<void> {
    try {
      // TODO: Créer un template spécifique pour la notification de changement d'email
      console.log(`Email change notification sent to ${oldEmail} for new email ${newEmail}`);
    } catch (error) {
      console.error("Failed to send email change notification:", error);
      // Ne pas faire échouer la demande si la notification échoue
    }
  }

  // ✅ Confirmer la vérification d'email par token
  async confirmEmailVerificationToken(token: string): Promise<void> {
    // Hasher le token reçu pour le comparer
    const hashedToken = crypto.createHash("sha256").update(token).digest("hex");

    // Chercher la demande de changement d'email
    const emailChangeRequest = await this.emailChangeRequestRepo.findOne({
      where: {
        tokenHash: hashedToken,
        status: EmailChangeStatus.PENDING,
      },
      relations: ["user"],
    });

    if (!emailChangeRequest) {
      // Check if token was already used
      const usedRequest = await this.emailChangeRequestRepo.findOne({
        where: {
          tokenHash: hashedToken,
          status: EmailChangeStatus.USED,
        },
      });

      if (usedRequest) {
        // Instead of throwing an error, return success since email was already verified
        return;
      }

      // Check if token was expired
      const expiredRequest = await this.emailChangeRequestRepo.findOne({
        where: {
          tokenHash: hashedToken,
          status: EmailChangeStatus.EXPIRED,
        },
      });

      if (expiredRequest) {
        throw new BadRequestException(
          "This verification link has expired. Please request a new email change.",
        );
      }

      throw new BadRequestException("Invalid verification token.");
    }

    // Vérifier si le token n'est pas expiré
    if (emailChangeRequest.expiresAt < new Date()) {
      // Marquer comme expiré
      await this.emailChangeRequestRepo.update(emailChangeRequest.id, {
        status: EmailChangeStatus.EXPIRED,
      });
      throw new BadRequestException("Verification token has expired");
    }

    // Vérifier si l'email n'est pas déjà pris par quelqu'un d'autre
    const existingUser = await this.userRepo.findOne({
      where: { email: emailChangeRequest.newEmail },
    });

    if (existingUser && existingUser.id !== emailChangeRequest.userId) {
      await this.emailChangeRequestRepo.update(emailChangeRequest.id, {
        status: EmailChangeStatus.CANCELED,
      });
      throw new ConflictException("Email is already in use");
    }

    // Transaction pour effectuer le changement d'email
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      // Mettre à jour l'email de l'utilisateur
      await queryRunner.manager.update(User, emailChangeRequest.userId, {
        email: emailChangeRequest.newEmail,
        emailVerified: true,
      });

      // Marquer la demande comme utilisée
      await queryRunner.manager.update(EmailChangeRequest, emailChangeRequest.id, {
        status: EmailChangeStatus.USED,
        usedAt: new Date(),
      });

      await queryRunner.commitTransaction();
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  // 🔐 Confirmer la vérification par code ou token (pour formulaire)
  async confirmEmailVerification(dto: { token?: string; code?: string }): Promise<void> {
    if (dto.token) {
      return this.confirmEmailVerificationToken(dto.token);
    }

    if (dto.code) {
      // Pour l'instant, on traite le code comme un token
      // Dans une implémentation plus avancée, on pourrait avoir des codes courts séparés
      return this.confirmEmailVerificationToken(dto.code);
    }

    throw new BadRequestException("Either token or code must be provided");
  }

  // 🔎 Obtenir le statut de vérification d'email
  async getEmailVerificationStatus(userId: string): Promise<{ verified: boolean; email: string }> {
    const user = await this.userRepo.findOne({
      where: { id: userId },
      select: ["email", "emailVerified"],
    });

    if (!user) {
      throw new NotFoundException("User not found");
    }

    return {
      verified: user.emailVerified || false,
      email: user.email,
    };
  }

  async getUserSummary(userId: string): Promise<UserSummaryResponseDto> {
    const user = await this.userRepo.findOne({
      where: { id: userId },
      relations: ["candidate", "recruiter"],
    });
    if (!user) {
      throw new NotFoundException("User not found");
    }
    if (user.role === UserRole.EMPLOYEE) {
      return {
        id: user.id,
        name: `${user.candidate?.firstName} ${user.candidate?.lastName}`,
        avatar: user.candidate?.picture ?? undefined,
        role: "employee",
        profileId: user.candidate?.id ?? undefined,
      };
    }
    if (user.role === UserRole.PRO) {
      return {
        id: user.id,
        name: user.recruiter?.companyName ?? "Entreprise",
        avatar: undefined,
        role: "pro",
      };
    }
    throw new NotFoundException("User not found");
  }

  async update(userId: string, data: Partial<User>): Promise<User> {
    return this.userRepo.save({ id: userId, ...data });
  }

  // delete user account
  async softDeleteAccount(userId: string): Promise<void> {
    // update user status to pending_delete
    await this.userRepo.update(userId, {
      status: UserStatus.PENDING_DELETE,
    });
  }
}
