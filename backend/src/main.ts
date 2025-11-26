import { join } from "node:path";
import { ZodValidationPipe } from "@anatine/zod-nestjs";
import { NestFactory } from "@nestjs/core";
import type { NestExpressApplication } from "@nestjs/platform-express";
import cookieParser from "cookie-parser";
import { ZodExceptionFilter } from "./_common/filters/zod-exception.filter";
import { AppModule } from "./app.module";

const allowedOrigins = [
  "http://localhost:3000",
  "http://0.0.0.0:3000",
  "https://shakethemap.guillaumeschaffer.fr",
];

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  app.useGlobalFilters(new ZodExceptionFilter());
  app.useGlobalPipes(new ZodValidationPipe());
  app.use(cookieParser());

  // Servir les fichiers statiques (photos de profil)
  app.useStaticAssets(join(__dirname, "..", "..", "uploads"), {
    prefix: "/uploads/",
  });

  app.enableCors({
    origin: (
      origin: string | undefined,
      callback: (error: Error | null, allow?: boolean) => void,
    ) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
  });

  await app.listen(5000);
}

bootstrap();
// Hot reload test - Sun Oct 19 13:58:06 +03 2025
