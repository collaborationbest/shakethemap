import { Module } from "@nestjs/common";
import type { Request } from "express";
import { LoggerModule as PinoLoggerModule } from "nestjs-pino";
import { v4 as uuid } from "uuid";
import { AppLoggerService } from "./app-logger.service";

@Module({
  imports: [
    PinoLoggerModule.forRoot({
      pinoHttp: {
        level: process.env.LOG_LEVEL || "error",
        // Generate or use existing correlation ID
        genReqId: (req: Request) => {
          const existingId = req.headers["x-correlation-id"] as string;
          const correlationId = existingId || uuid();

          // Store in request
          (req as any).correlationId = correlationId;

          return correlationId;
        },
        // Disable automatic request logging to avoid clutter
        autoLogging: {
          ignore: (_req: any) => true,
        },
        transport:
          process.env.NODE_ENV !== "production"
            ? {
                target: "pino-pretty",
                options: {
                  colorize: true,
                  translateTime: "SYS:standard",
                  ignore: "pid,hostname,req,res",
                  messageFormat: "{correlationId} - {context} - {msg}",
                  minimumLevel: "error", // Afficher uniquement les erreurs et plus critiques
                },
              }
            : undefined,
        // Use customProps to inject correlationId and context
        customProps: (req: Request) => {
          const correlationId = (req as any).correlationId || req.id;
          return {
            correlationId: correlationId || "no-correlation-id",
            context: "HTTP", // Add context for HTTP logs
          };
        },
        serializers: {
          req: (req: any) => ({
            id: req.id,
            method: req.method,
            url: req.url,
            query: req.query,
            params: req.params,
            correlationId: req.correlationId,
            headers: {
              host: req.headers.host,
              "user-agent": req.headers["user-agent"],
              "content-type": req.headers["content-type"],
              authorization: req.headers.authorization ? "[REDACTED]" : undefined,
            },
          }),
          res: (res: any) => ({
            statusCode: res.statusCode,
            headers: {
              "content-type": res.headers?.["content-type"],
              "content-length": res.headers?.["content-length"],
            },
          }),
          err: (err: any) => ({
            type: err.constructor.name,
            message: err.message,
            stack: err.stack,
          }),
        },
        formatters: {
          level: (label: string) => {
            return { level: label };
          },
        },
        timestamp: () => `,"timestamp":"${new Date().toISOString()}"`,
      } as any,
    }),
  ],
  providers: [AppLoggerService],
  exports: [AppLoggerService],
})
export class LoggerModule {}
