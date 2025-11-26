import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from "@nestjs/common";
import { BaseResponseDto } from "../_common/base-response.dto";
import { CurrentUser } from "../auth/decorators/current-user.decorator";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { User } from "../users/entities/user.entity";
import { ApplicationsService } from "./applications.service";
import { CreateApplicationDto } from "./dto/create-application.dto";
import { UpdateApplicationStatusDto } from "./dto/update-application-status.dto";

@Controller("applications")
@UseGuards(JwtAuthGuard)
export class ApplicationsController {
  constructor(private readonly applicationsService: ApplicationsService) {}

  @Post()
  async create(
    @Body() createApplicationDto: CreateApplicationDto,
    @CurrentUser() user: User,
  ): Promise<BaseResponseDto> {
    const result = await this.applicationsService.create(createApplicationDto, user);

    return {
      data: result,
      meta: {
        version: "1.0",
      },
    };
  }

  @Get()
  async findAll(@CurrentUser() user: User): Promise<BaseResponseDto> {
    const result = await this.applicationsService.findAll(user);

    return {
      data: result,
      meta: {
        version: "1.0",
      },
    };
  }

  @Get(":id")
  async findOne(@Param("id") id: string, @CurrentUser() user: User): Promise<BaseResponseDto> {
    const result = await this.applicationsService.findOne(id, user);

    return {
      data: result,
      meta: {
        version: "1.0",
      },
    };
  }

  @Get("candidate/:candidateId")
  async findByCandidate(
    @Param("candidateId") candidateId: string,
    @CurrentUser() user: User,
  ): Promise<BaseResponseDto> {
    const result = await this.applicationsService.findByCandidate(candidateId, user);

    return {
      data: result,
      meta: {
        version: "1.0",
      },
    };
  }

  @Get("offer/:offerId")
  async findByOffer(
    @Param("offerId") offerId: string,
    @CurrentUser() user: User,
  ): Promise<BaseResponseDto> {
    const result = await this.applicationsService.findByOffer(offerId, user);

    return {
      data: result,
      meta: {
        version: "1.0",
      },
    };
  }

  @Patch(":id/status")
  async updateStatus(
    @Param("id") id: string,
    @Body() updateStatusDto: UpdateApplicationStatusDto,
    @CurrentUser() user: User,
  ): Promise<BaseResponseDto> {
    const result = await this.applicationsService.updateStatus(id, updateStatusDto, user);

    return {
      data: result,
      meta: {
        version: "1.0",
      },
    };
  }

  @Delete(":id")
  async remove(@Param("id") id: string, @CurrentUser() user: User): Promise<BaseResponseDto> {
    const result = await this.applicationsService.remove(id, user);

    return {
      data: result,
      meta: {
        version: "1.0",
      },
    };
  }

  @Post("cancel")
  async cancel(
    @Body() body: { message: string; applicationId: string; offerId: string },
    @CurrentUser() user: User,
  ): Promise<BaseResponseDto> {
    await this.applicationsService.cancel(body.applicationId, body.offerId, body.message, user);

    return {
      data: {
        message: "Candidature annulée avec succès",
      },
      meta: {
        version: "1.0",
      },
    };
  }
}
