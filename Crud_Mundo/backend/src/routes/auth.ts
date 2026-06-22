import { Router } from "express";
import { prisma } from "../prisma";
import { createAccessToken, hashPassword, verifyPassword } from "../security";
import { loginSchema, registerSchema } from "../validators";

const router = Router();

router.post("/register", async (req, res, next) => {
  try {
    const payload = registerSchema.parse(req.body);
    const existing = await prisma.user.findUnique({ where: { email: payload.email } });
    if (existing) {
      return res.status(409).json({ error: "Email já cadastrado" });
    }

    const user = await prisma.user.create({
      data: { email: payload.email, passwordHash: hashPassword(payload.password) },
    });

    const token = createAccessToken(user.id, user.email);
    return res.status(201).json({ token, user: { id: user.id, email: user.email } });
  } catch (error) {
    next(error);
  }
});

router.post("/login", async (req, res, next) => {
  try {
    const payload = loginSchema.parse(req.body);
    const user = await prisma.user.findUnique({ where: { email: payload.email } });
    if (!user || !verifyPassword(payload.password, user.passwordHash)) {
      return res.status(401).json({ error: "Credenciais inválidas" });
    }

    const token = createAccessToken(user.id, user.email);
    return res.json({ token, user: { id: user.id, email: user.email } });
  } catch (error) {
    next(error);
  }
});

export default router;
