import dotenv from "dotenv";

dotenv.config();

export const env = {
  port: Number(process.env.PORT ?? 5000),

  nodeEnv:
    process.env.NODE_ENV ?? "development",

  frontendUrl:
    process.env.FRONTEND_URL ??
    "http://localhost:3000",

  database: {
    host: process.env.DB_HOST ?? "localhost",

    port: Number(process.env.DB_PORT ?? 3306),

    user: process.env.DB_USER ?? "root",

    password: process.env.DB_PASSWORD ?? "",

    name:
      process.env.DB_NAME ?? "react_context_db",
  },
};