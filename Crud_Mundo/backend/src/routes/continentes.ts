import { Router } from "express";
import { prisma } from "../prisma";
import { continenteSchema, paginationSchema } from "../validators";

const router = Router();

router.post("/", async (req, res, next) => {
  try {
    const payload = continenteSchema.parse(req.body);
    const continente = await prisma.continente.create({ data: payload });
    return res.status(201).json(continente);
  } catch (error) {
    next(error);
  }
});

router.get("/", async (req, res, next) => {
  try {
    const { page, page_size } = paginationSchema.parse(req.query);
    const skip = (page - 1) * page_size;
    const total = await prisma.continente.count();
    const items = await prisma.continente.findMany({
      skip,
      take: page_size,
      orderBy: { nome: "asc" },
    });
    return res.json({ page, page_size, total, items });
  } catch (error) {
    next(error);
  }
});

router.get("/search", async (req, res, next) => {
  try {
    const { name } = req.query as { name?: string };
    if (!name) {
      return res.status(400).json({ error: "Campo 'name' é obrigatório" });
    }

    const { page, page_size } = paginationSchema.parse(req.query);
    const skip = (page - 1) * page_size;
    const where = { nome: { contains: name, mode: "insensitive" } } as any;
    const total = await prisma.continente.count({ where });
    const items = await prisma.continente.findMany({ where, skip, take: page_size, orderBy: { nome: "asc" } });
    return res.json({ page, page_size, total, items });
  } catch (error) {
    next(error);
  }
});

router.put("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const payload = continenteSchema.parse(req.body);
    const existing = await prisma.continente.findUnique({ where: { id } });
    if (!existing) {
      return res.status(404).json({ error: "Continente não encontrado" });
    }

    const updated = await prisma.continente.update({ where: { id }, data: payload });
    return res.json(updated);
  } catch (error) {
    next(error);
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const existing = await prisma.continente.findUnique({ where: { id } });
    if (!existing) {
      return res.status(404).json({ error: "Continente não encontrado" });
    }

    await prisma.continente.delete({ where: { id } });
    return res.json({ success: true });
  } catch (error) {
    next(error);
  }
});

export default router;
