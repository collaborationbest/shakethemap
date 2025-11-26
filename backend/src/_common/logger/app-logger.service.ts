import { Injectable } from "@nestjs/common";
import { InjectPinoLogger, type PinoLogger } from "nestjs-pino";

@Injectable()
export class AppLoggerService {
  constructor(@InjectPinoLogger(AppLoggerService.name) readonly pinoLogger: PinoLogger) {}

  /**
   * Gets contextual data including correlation ID and context
   */
  private getContextualData(context?: string, meta?: Record<string, any>) {
    // Get correlationId from the underlying pino logger's bindings
    const bindings = (this.pinoLogger as any).logger?.bindings?.() || {};
    const correlationId = bindings.correlationId;

    const contextData: Record<string, any> = {};

    if (correlationId) {
      contextData.correlationId = correlationId;
    }

    if (context) {
      contextData.context = context;
    }

    if (meta && typeof meta === "object") {
      // Filter out any 'req' or 'res' objects that might be passed
      // biome-ignore lint/correctness/noUnusedVariables: <>
      const { req, res, ...cleanMeta } = meta;
      Object.assign(contextData, cleanMeta);
    }

    return contextData;
  }

  /**
   * Format log message with structured information
   */
  private formatMessage(message: string, meta?: Record<string, any>): string {
    const parts: string[] = [message];

    if (meta?.params) {
      parts.push(`params: ${JSON.stringify(meta.params)}`);
    }

    return parts.join(" - ");
  }

  /**
   * Log a verbose message
   */
  verbose(message: string, context?: string, meta?: Record<string, any>) {
    const formattedMessage = this.formatMessage(message, meta);
    this.pinoLogger.trace(this.getContextualData(context, meta), formattedMessage);
  }

  /**
   * Log a debug message
   */
  debug(message: string, context?: string, meta?: Record<string, any>) {
    const formattedMessage = this.formatMessage(message, meta);
    this.pinoLogger.debug(this.getContextualData(context, meta), formattedMessage);
  }

  /**
   * Log an info message
   */
  log(message: string, context?: string, meta?: Record<string, any>) {
    const formattedMessage = this.formatMessage(message, meta);
    this.pinoLogger.info(this.getContextualData(context, meta), formattedMessage);
  }

  /**
   * Log an info message (alias for log)
   */
  info(message: string, context?: string, meta?: Record<string, any>) {
    const formattedMessage = this.formatMessage(message, meta);
    this.pinoLogger.info(this.getContextualData(context, meta), formattedMessage);
  }

  /**
   * Log a warning message
   */
  warn(message: string, context?: string, meta?: Record<string, any>) {
    const formattedMessage = this.formatMessage(message, meta);
    this.pinoLogger.warn(this.getContextualData(context, meta), formattedMessage);
  }

  /**
   * Log an error message
   */
  error(message: string, context?: string, error?: Error, meta?: Record<string, any>) {
    const formattedMessage = this.formatMessage(message, meta);
    const contextData = this.getContextualData(context, meta);

    if (error instanceof Error) {
      this.pinoLogger.error(
        {
          ...contextData,
          err: error,
        },
        formattedMessage,
      );
    } else {
      this.pinoLogger.error(contextData, formattedMessage);
    }
  }

  /**
   * Log a fatal message
   */
  fatal(message: string, context?: string, error?: Error, meta?: Record<string, any>) {
    const formattedMessage = this.formatMessage(message, meta);
    const contextData = this.getContextualData(context, meta);

    if (error instanceof Error) {
      this.pinoLogger.fatal(
        {
          ...contextData,
          err: error,
        },
        formattedMessage,
      );
    } else {
      this.pinoLogger.fatal(contextData, formattedMessage);
    }
  }

  /**
   * Create a child logger with specific context that persists across multiple log calls
   */
  child(context: Record<string, any>) {
    // Get correlationId from the underlying pino logger's bindings
    const bindings = (this.pinoLogger as any).logger?.bindings?.() || {};
    const correlationId = bindings.correlationId;

    const logContext = { ...context };

    if (correlationId) {
      logContext.correlationId = correlationId;
    }

    const childLogger = this.pinoLogger.logger.child(logContext);

    return {
      verbose: (message: string, meta?: Record<string, any>) =>
        childLogger.trace({ ...meta }, message),
      debug: (message: string, meta?: Record<string, any>) =>
        childLogger.debug({ ...meta }, message),
      log: (message: string, meta?: Record<string, any>) => childLogger.info({ ...meta }, message),
      info: (message: string, meta?: Record<string, any>) => childLogger.info({ ...meta }, message),
      warn: (message: string, meta?: Record<string, any>) => childLogger.warn({ ...meta }, message),
      error: (message: string, error?: Error, meta?: Record<string, any>) => {
        const errorData = { ...meta };
        if (error instanceof Error) {
          errorData.err = error;
        }
        childLogger.error(errorData, message);
      },
      fatal: (message: string, error?: Error, meta?: Record<string, any>) => {
        const errorData = { ...meta };
        if (error instanceof Error) {
          errorData.err = error;
        }
        childLogger.fatal(errorData, message);
      },
    };
  }

  /**
   * Set log level dynamically
   */
  setLogLevel(level: "trace" | "debug" | "info" | "warn" | "error" | "fatal") {
    this.pinoLogger.logger.level = level;
  }

  /**
   * Get the underlying pino logger instance
   */
  getPinoLogger() {
    return this.pinoLogger.logger;
  }
}
