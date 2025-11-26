import { extname } from "node:path";
import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Req,
  Request,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from "@nestjs/common";
import { FileInterceptor } from "@nestjs/platform-express";
import { BaseResponseDto } from "_common/base-response.dto";
import { Action } from "_common/casl/ability.factory";
import { CheckPolicies } from "_common/decorators/check-policies.decorator";
import { PoliciesGuard } from "_common/guards/policies.guard";
import { AuthenticatedRequest } from "auth/dtos/authenticated-request.dto";
import { JwtAuthGuard } from "auth/guards/jwt-auth.guard";
import * as multer from "multer";
import { v4 as uuidv4 } from "uuid";
import { Candidate } from "./candidate.entity";
import { CandidateService } from "./candidate.service";
import { CandidatePublic } from "./dtos/candidate-public.dto";
import { UpdateCandidateDto } from "./dtos/update-candidate.dto";

const PHOTO_UPLOAD_CONFIG = {
  storage: multer.diskStorage({
    destination: "./uploads/profiles",
    filename: (_req: any, file: any, cb: any) => {
      const uniqueName = `${uuidv4()}${extname(file.originalname)}`;
      cb(null, uniqueName);
    },
  }),
  fileFilter: (_req: any, file: any, cb: any) => {
    if (!file.mimetype.startsWith("image/")) {
      cb(new BadRequestException("Only image files are allowed"), false);
      return;
    }
    cb(null, true);
  },
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB
  },
};

const FILE_UPLOAD_CONFIG = {
  storage: multer.diskStorage({
    destination: "./uploads/cvs",
    filename: (_req: any, file: any, cb: any) => {
      const uniqueName = `${uuidv4()}${extname(file.originalname)}`;
      cb(null, uniqueName);
    },
  }),
  fileFilter: (_req: any, file: any, cb: any) => {
    // allow pdf and word files
    if (
      !file.mimetype.startsWith("application/pdf") &&
      !file.mimetype.startsWith("application/msword")
    ) {
      cb(new BadRequestException("Only pdf and word files are allowed"), false);
      return;
    }
    cb(null, true);
  },
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB
  },
};

@Controller("candidates")
@UseGuards(JwtAuthGuard, PoliciesGuard) // Apply to all protected routes
export class CandidatesController {
  constructor(private readonly candidateService: CandidateService) {}

  @Get("")
  @CheckPolicies((ability) => ability.can(Action.Read, Candidate))
  async getMyCandidate(@Req() req: AuthenticatedRequest): Promise<BaseResponseDto<Candidate>> {
    return {
      data: await this.candidateService.findByUserId(req.user.id),
    };
  }

  @Patch("")
  @CheckPolicies((ability) => ability.can(Action.Update, Candidate))
  async updateMyCandidate(
    @Req() req: AuthenticatedRequest,
    @Body() dto: UpdateCandidateDto,
  ): Promise<BaseResponseDto<Candidate>> {
    console.log("updateMyCandidate", dto);
    return {
      data: await this.candidateService.update(req.user.id, dto),
    };
  }

  @Get("public/near-me")
  @CheckPolicies((ability) => ability.can(Action.Read, Candidate))
  async getCandidatesNearMe(
    @Req() req: AuthenticatedRequest,
  ): Promise<BaseResponseDto<CandidatePublic[]>> {
    return {
      data: await this.candidateService.findPublicByLocation(req.user.id),
    };
  }

  @Get("public/:id")
  @CheckPolicies((ability) => ability.can(Action.Read, Candidate))
  async getCandidate(@Param("id") id: string): Promise<BaseResponseDto<CandidatePublic>> {
    return {
      data: await this.candidateService.findPublicByCandidateId(id),
    };
  }

  @Get("is-complete/")
  @CheckPolicies((ability) => ability.can(Action.Read, Candidate))
  async isComplete(@Req() req: AuthenticatedRequest): Promise<BaseResponseDto<boolean>> {
    return {
      data: await this.candidateService.isComplete(req.user.id),
    };
  }

  @Post("photo")
  @CheckPolicies((ability) => ability.can(Action.Update, Candidate))
  @UseInterceptors(FileInterceptor("photo", PHOTO_UPLOAD_CONFIG))
  async uploadEmployeePhoto(
    @Request() req: AuthenticatedRequest,
    @UploadedFile() file: any,
  ): Promise<BaseResponseDto<{ photoUrl: string }>> {
    if (!file) {
      throw new BadRequestException("No file uploaded");
    }
    const photoUrl = `/uploads/profiles/${file.filename}`;
    await this.candidateService.update(req.user.id, {
      picture: photoUrl,
    });

    return {
      data: { photoUrl },
    };
  }

  @Post("cv")
  @UseInterceptors(FileInterceptor("cv", FILE_UPLOAD_CONFIG))
  async uploadEmployeeCV(@UploadedFile() file: any): Promise<BaseResponseDto<{ cvUrl: string }>> {
    if (!file) {
      throw new BadRequestException("No file uploaded");
    }
    const cvUrl = `/uploads/cvs/${file.filename}`;

    return {
      data: { cvUrl },
    };
  }

  @Post("update")
  @CheckPolicies((ability) => ability.can(Action.Update, Candidate))
  async updateCandidate(
    @Req() req: AuthenticatedRequest,
    @Body() dto: UpdateCandidateDto,
  ): Promise<BaseResponseDto<Candidate>> {
    return {
      data: await this.candidateService.updateCandidate(req.user.id, dto),
    };
  }
}
