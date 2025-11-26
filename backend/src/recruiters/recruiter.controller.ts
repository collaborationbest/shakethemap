import { Controller, Get, Post, Req, UseGuards } from "@nestjs/common";
import { BaseResponseDto } from "_common/base-response.dto";
import { Roles } from "_common/decorators/roles.decorator";
import { RolesGuard } from "_common/guards/roles.guard";
import { AuthenticatedRequest } from "auth/dtos/authenticated-request.dto";
import { JwtAuthGuard } from "auth/guards/jwt-auth.guard";
import { Recruiter } from "./recruiter.entity";
import { RecruiterService } from "./recruiter.service";

@Controller("recruiters")
@UseGuards(JwtAuthGuard, RolesGuard) // Apply to all routes in this controller
@Roles("pro") // Only "pro" users can access this controller
export class RecruiterController {
  constructor(private readonly recruiterService: RecruiterService) {}

  @Get("")
  async getMyRecruiter(@Req() req: AuthenticatedRequest): Promise<BaseResponseDto<Recruiter>> {
    return {
      data: await this.recruiterService.findByUserId(req.user.id),
    };
  }

  // get recruiter details
  @Get("details")
  async getRecruiterDetails(@Req() req: AuthenticatedRequest) {
    return {
      data: await this.recruiterService.getRecruiterDetails(req.user.id),
    };
  }

  @Post("email")
  async updateRecruiterEmail(@Req() req: AuthenticatedRequest) {
    return {
      data: await this.recruiterService.updateRecruiterEmail(req.user.id, req.body.email),
    };
  }
}
