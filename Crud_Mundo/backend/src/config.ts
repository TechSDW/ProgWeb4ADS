import dotenv from "dotenv";

dotenv.config();

const env = process.env;

export const config = {
  databaseUrl: env.DATABASE_URL ?? "",
  jwtSecret: env.JWT_SECRET ?? "",
  jwtExpireMinutes: Number(env.JWT_EXPIRE_MINUTES ?? "120"),
  openWeatherApiKey: env.OPENWEATHER_API_KEY ?? "",
};

if (!config.databaseUrl) {
  throw new Error("A variável DATABASE_URL não está configurada em .env");
}

if (!config.jwtSecret) {
  throw new Error("A variável JWT_SECRET não está configurada em .env");
}
