import { Test, type TestingModule } from "@nestjs/testing";
import { getLoggerToken } from "nestjs-pino";
import { AppLoggerService } from "./app-logger.service";

describe("AppLoggerService", () => {
  let service: AppLoggerService;

  const mockPinoLogger = {
    info: jest.fn(),
    debug: jest.fn(),
    warn: jest.fn(),
    error: jest.fn(),
    fatal: jest.fn(),
    trace: jest.fn(),
    logger: {
      info: jest.fn(),
      debug: jest.fn(),
      warn: jest.fn(),
      error: jest.fn(),
      fatal: jest.fn(),
      trace: jest.fn(),
      child: jest.fn().mockReturnValue({
        info: jest.fn(),
        debug: jest.fn(),
        warn: jest.fn(),
        error: jest.fn(),
        fatal: jest.fn(),
        trace: jest.fn(),
      }),
      bindings: jest.fn().mockReturnValue({ correlationId: "test-correlation-id" }),
      level: "info",
    },
  };

  beforeEach(async () => {
    jest.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AppLoggerService,
        {
          provide: getLoggerToken(AppLoggerService.name),
          useValue: mockPinoLogger,
        },
      ],
    }).compile();

    service = module.get<AppLoggerService>(AppLoggerService);
  });

  it("should be defined", () => {
    expect(service).toBeDefined();
  });

  it("should log info message without context", () => {
    service.log("test message");
    expect(mockPinoLogger.info).toHaveBeenCalledWith({}, "test message");
  });

  it("should log info message with context", () => {
    service.log("test message", "TestContext");
    expect(mockPinoLogger.info).toHaveBeenCalledWith({ context: "TestContext" }, "test message");
  });

  it("should log with correlation ID from bindings", () => {
    service.info("test message with correlation", "TestContext");
    expect(mockPinoLogger.info).toHaveBeenCalledWith(
      expect.objectContaining({
        correlationId: "test-correlation-id",
        context: "TestContext",
      }),
      "test message with correlation",
    );
  });

  it("should log debug message", () => {
    service.debug("debug message", "TestContext", { extra: "data" });
    expect(mockPinoLogger.debug).toHaveBeenCalledWith(
      expect.objectContaining({
        context: "TestContext",
        extra: "data",
      }),
      "debug message",
    );
  });

  it("should log warning message", () => {
    service.warn("warning message", "TestContext");
    expect(mockPinoLogger.warn).toHaveBeenCalledWith(
      expect.objectContaining({
        context: "TestContext",
      }),
      "warning message",
    );
  });

  it("should log error with Error object", () => {
    const error = new Error("Test error");
    service.error("Error occurred", "TestContext", error);

    expect(mockPinoLogger.error).toHaveBeenCalledWith(
      expect.objectContaining({
        correlationId: "test-correlation-id",
        context: "TestContext",
        err: error,
      }),
      "Error occurred",
    );
  });

  it("should log error without Error object", () => {
    service.error("Error occurred", "TestContext");

    expect(mockPinoLogger.error).toHaveBeenCalledWith(
      expect.objectContaining({
        context: "TestContext",
      }),
      "Error occurred",
    );
  });

  it("should log fatal with Error object", () => {
    const error = new Error("Fatal error");
    service.fatal("Fatal error occurred", "TestContext", error);

    expect(mockPinoLogger.fatal).toHaveBeenCalledWith(
      expect.objectContaining({
        context: "TestContext",
        err: error,
      }),
      "Fatal error occurred",
    );
  });

  it("should create child logger with context", () => {
    const context = { userId: "user123", service: "TestService" };
    const childLogger = service.child(context);

    expect(childLogger).toBeDefined();
    expect(mockPinoLogger.logger.child).toHaveBeenCalledWith(
      expect.objectContaining({
        ...context,
        correlationId: "test-correlation-id",
      }),
    );
  });

  it("should log with metadata", () => {
    const metadata = { userId: "user123", action: "test" };
    service.info("test with metadata", "TestContext", metadata);

    expect(mockPinoLogger.info).toHaveBeenCalledWith(
      expect.objectContaining({
        context: "TestContext",
        userId: "user123",
        action: "test",
      }),
      "test with metadata",
    );
  });

  it("should format message with params in metadata", () => {
    const metadata = { params: { id: "123", name: "test" } };
    service.info("method called", "TestContext", metadata);

    expect(mockPinoLogger.info).toHaveBeenCalledWith(
      expect.objectContaining({
        context: "TestContext",
        params: { id: "123", name: "test" },
      }),
      expect.stringContaining("params:"),
    );
  });

  it("should handle missing bindings gracefully", () => {
    mockPinoLogger.logger.bindings = jest.fn().mockReturnValue({});

    service.info("test without correlationId", "TestContext");

    expect(mockPinoLogger.info).toHaveBeenCalledWith(
      expect.objectContaining({
        context: "TestContext",
      }),
      "test without correlationId",
    );
  });

  it("should filter out req and res from metadata", () => {
    const metadata = {
      req: { method: "GET", url: "/test" },
      res: { statusCode: 200 },
      userId: "user123",
    };

    service.info("test with req/res", "TestContext", metadata);

    expect(mockPinoLogger.info).toHaveBeenCalledWith(
      expect.objectContaining({
        context: "TestContext",
        userId: "user123",
      }),
      "test with req/res",
    );

    const callArgs = mockPinoLogger.info.mock.calls[0][0];
    expect(callArgs).not.toHaveProperty("req");
    expect(callArgs).not.toHaveProperty("res");
  });
});
