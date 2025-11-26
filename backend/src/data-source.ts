// src/data-source.ts
import "dotenv/config";
import path from "node:path";
import { DataSource } from "typeorm";

console.log("DB_HOST:", process.env.DB_HOST);
console.log("DB_PORT:", process.env.DB_PORT);
console.log("DB_USERNAME:", process.env.DB_USERNAME);
console.log("DB_PASSWORD:", process.env.DB_PASSWORD);
console.log("DB_DATABASE:", process.env.DB_DATABASE);
console.log("ENTITIES:", path.resolve(process.cwd(), "src/**/*.entity.{ts,js}"));

export default new DataSource({
  type: "mysql",
  host: "db",
  port: +(process.env.DB_PORT ?? 3306),
  username: process.env.DB_USERNAME ?? "root",
  password: process.env.DB_PASSWORD ?? "password",
  database: process.env.DB_DATABASE ?? "shakethemap",
  entities: [path.resolve(process.cwd(), "src/**/*.entity.{ts,js}")],
  migrations: [path.resolve(process.cwd(), "src/migrations/*.{ts,js}")],
  synchronize: false,
  migrationsRun: false,
});

console.log("ENTITIES:", DataSource);
