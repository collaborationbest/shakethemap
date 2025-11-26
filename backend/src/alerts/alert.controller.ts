// src/alerts/alert.controller.ts
import {
  Body,
  Controller,
  Delete,
  ForbiddenException,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Request,
  UseGuards,
} from "@nestjs/common";
import { AuthenticatedRequest } from "auth/dtos/authenticated-request.dto";
import { JwtAuthGuard } from "auth/guards/jwt-auth.guard";
import { UserRole } from "users/user-role.enum";
import { AlertService } from "./alert.service";
import { CreateAlertDto } from "./dto/create-alert.dto";

@Controller("alerts")
@UseGuards(JwtAuthGuard)
export class AlertController {
  constructor(private readonly alertService: AlertService) {}

  // 📋 Récupérer l'alerte de l'employé connecté
  @Get()
  async getAlert(@Request() req: AuthenticatedRequest) {
    const user = req.user;

    if (user.role !== UserRole.EMPLOYEE) {
      throw new ForbiddenException("Only employees can view alerts");
    }

    return this.alertService.findByUserId(user.id);
  }

  // 🟢 Créer ou mettre à jour l'alerte (employé connecté uniquement)
  @Post()
  async saveAlert(@Request() req: AuthenticatedRequest, @Body() dto: CreateAlertDto) {
    const user = req.user;

    if (user.role !== UserRole.EMPLOYEE) {
      throw new ForbiddenException("Only employees can save alerts");
    }

    return this.alertService.createOrUpdate(user.id, dto);
  }

  // ❌ Supprimer l'alerte
  @Delete()
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteAlert(@Request() req: AuthenticatedRequest) {
    const user = req.user;

    if (user.role !== UserRole.EMPLOYEE) {
      throw new ForbiddenException("Only employees can delete alerts");
    }

    await this.alertService.deleteByUserId(user.id);
  }
}
