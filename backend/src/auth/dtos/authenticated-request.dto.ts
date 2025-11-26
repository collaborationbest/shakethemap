import type { Request } from "express";
import type { JwtPayloadDto } from "./jwt-payload.dto";

export interface AuthenticatedRequest extends Request {
  user: JwtPayloadDto;
  correlationId: string;
}
