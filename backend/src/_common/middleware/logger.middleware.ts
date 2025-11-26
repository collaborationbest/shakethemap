// common/middleware/logger.middleware.ts
import { Injectable, type NestMiddleware } from "@nestjs/common";
import type { NextFunction, Request, Response } from "express";

@Injectable()
export class LoggerMiddleware implements NestMiddleware {
  use(_req: Request, res: Response, next: NextFunction) {
    const start = Date.now();

    res.on("finish", () => {
      const _duration = Date.now() - start;
      const _status = res.statusCode;
      //console.log(`[${method}] ${originalUrl} ${status} - ${duration}ms`);
    });

    next();
  }
}
