// common/filters/zod-exception.filter.ts
import {
  type ArgumentsHost,
  BadRequestException,
  Catch,
  type ExceptionFilter,
  Logger,
} from "@nestjs/common";
import type { Response } from "express";
import type { ZodFormattedError } from "zod";

@Catch(BadRequestException)
export class ZodExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(ZodExceptionFilter.name);

  catch(exception: BadRequestException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const res = ctx.getResponse<Response>();

    const status = exception.getStatus();
    const errResp: any = exception.getResponse();

    // Log the full exception for debugging
    this.logger.error("BadRequestException caught:", {
      message: exception.message,
      response: errResp,
      stack: exception.stack,
    });

    // Check if this is a Zod validation error
    if (
      typeof errResp === "object" &&
      "message" in errResp &&
      typeof errResp.message === "object"
    ) {
      const formatted = errResp.message as ZodFormattedError<any>;

      const parsedErrors = Object.entries(formatted).reduce(
        (acc, [field, val]) => {
          if (field === "_errors") return acc;
          acc[field] = (val as any)._errors;
          return acc;
        },
        {} as Record<string, string[]>,
      );

      this.logger.warn(`Zod validation failed for fields:`);
      this.logger.warn(JSON.stringify(parsedErrors, null, 2));

      return res.status(status).json({
        statusCode: status,
        error: "Validation Error",
        message: "Validation failed",
        validationErrors: parsedErrors,
      });
    }

    // Check if the message is an array (common Zod error format)
    if (typeof errResp === "object" && "message" in errResp && Array.isArray(errResp.message)) {
      const zodErrors = errResp.message.map((err: any) => ({
        field: err.path?.join(".") || "unknown",
        message: err.message,
        code: err.code,
      }));

      this.logger.warn(`Zod validation failed (array format):`);
      this.logger.warn(JSON.stringify(zodErrors, null, 2));

      return res.status(status).json({
        statusCode: status,
        error: "Validation Error",
        message: "Validation failed",
        validationErrors: zodErrors,
      });
    }

    // fallback - log everything we have
    this.logger.warn(`BadRequestException (fallback):`);
    this.logger.warn(JSON.stringify(errResp, null, 2));
    return res.status(status).json(errResp);
  }
}
