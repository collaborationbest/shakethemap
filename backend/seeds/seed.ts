// seeds/seed.ts
import { NestFactory } from "@nestjs/core";
import { DataSource } from "typeorm";
import { AppModule } from "../src/app.module";

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);

  const _dataSource = app.get(DataSource);

  console.log("✅ Seeding finished");
  await app.close();
}

bootstrap().catch((err) => {
  console.error("❌ Error during seeding:", err);
  process.exit(1);
});
