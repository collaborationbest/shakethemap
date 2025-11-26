// correlation-id.middleware.ts
import { Injectable, type NestMiddleware } from "@nestjs/common";
import type { NextFunction, Request, Response } from "express";
import { v4 as uuid } from "uuid";

@Injectable()
export class CorrelationIdMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const incomingId = req.headers["x-correlation-id"] as string | undefined;
    const correlationId = incomingId || uuid();

    // Attache à la requête (accessible via AuthenticatedRequest)
    (req as any).correlationId = correlationId;

    // Réplique dans la réponse pour faciliter le tracing
    res.setHeader("x-correlation-id", correlationId);

    next();
  }
}
