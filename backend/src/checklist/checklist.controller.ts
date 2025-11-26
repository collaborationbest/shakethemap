import { Controller, Get, Request, UseGuards } from "@nestjs/common";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { ChecklistService } from "./checklist.service";
import { ChecklistResponseDto } from "./checklist-response.dto";

@Controller("checklist")
@UseGuards(JwtAuthGuard)
export class ChecklistController {
  constructor(private readonly checklistService: ChecklistService) {}

  @Get("employee")
  async getEmployeeChecklist(@Request() req: any): Promise<ChecklistResponseDto> {
    try {
      const checklistItems = await this.checklistService.getEmployeeChecklist(req.user.sub);

      return {
        data: checklistItems,
        meta: {},
      };
    } catch (_error) {
      return {
        meta: {},
        error: {
          code: "CHECKLIST_ERROR",
          message: "Erreur lors de la récupération de la checklist",
          details: "",
        },
      };
    }
  }
}
