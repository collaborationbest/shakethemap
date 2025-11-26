require("dotenv/config");
const { DataSource } = require("typeorm");

module.exports = new DataSource({
  type: "mysql",
  host: process.env.DB_HOST || "shakethemap-db", // <= nom du service MySQL dans docker-compose
  port: +(process.env.DB_PORT || 3306),
  username: process.env.DB_USERNAME || "root",
  password: process.env.DB_PASSWORD || "password",
  database: process.env.DB_DATABASE || "shakethemap",
  entities: ["dist/src/**/*.entity.js"], // IMPORTANT: chemins vers le build JS
  migrations: ["dist/src/migrations/*.js"],
  synchronize: false,
  migrationsRun: false,
});
