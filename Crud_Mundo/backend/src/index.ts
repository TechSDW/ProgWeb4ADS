import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { prisma } from "./prisma";
import authRouter from "./routes/auth";
import continentesRouter from "./routes/continentes";
import paisesRouter from "./routes/paises";
import cidadesRouter from "./routes/cidades";
import searchRouter from "./routes/search";
import { errorHandler } from "./middlewares/errorHandler";

dotenv.config();

const app = express();
const port = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/auth", authRouter);
app.use("/continentes", continentesRouter);
app.use("/paises", paisesRouter);
app.use("/cidades", cidadesRouter);
app.use("/search", searchRouter);

app.use(errorHandler);

async function start() {
  try {
    await prisma.$connect();
    app.listen(port, () => {
      console.log(`CRUD Mundo API rodando em http://localhost:${port}`);
    });
  } catch (error) {
    console.error("Erro ao iniciar o backend:", error);
    process.exit(1);
  }
}

start();
