import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from "@nestjs/common";
import { Observable } from "rxjs";
import { tap } from "rxjs/operators";
import { AppLoggerService } from "../logger/app-logger.service";

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  constructor(private readonly logger: AppLoggerService) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest();
    const handler = context.getHandler();
    const controller = context.getClass();

    // Get controller and method name
    const controllerName = controller.name;
    const methodName = handler.name;
    const fullMethodName = `${controllerName}.${methodName}`;

    // Get request parameters
    const params = {
      body: request.body,
      query: request.query,
      params: request.params,
    };

    // Log the method call with parameters
    if (methodName !== "getMe") {
      this.logger.info(`Method called`, fullMethodName, { params });
    }

    const now = Date.now();

    return next.handle().pipe(
      tap({
        next: (data) => {
          const duration = Date.now() - now;
          if (methodName !== "getMe") {
            this.logger.info(`Method completed`, fullMethodName, {
              duration: `${duration}ms`,
              hasResult: !!data,
            });
          }
        },
        error: (error) => {
          const duration = Date.now() - now;

          this.logger.error(
            `Method failed`,
            fullMethodName,
            error instanceof Error ? error : new Error(String(error)),
            { duration: `${duration}ms` },
          );
        },
      }),
    );
  }
}
