import { Router } from "express";
import { prisma } from "../prisma";
import { paginationSchema, searchEntitySchema } from "../validators";

const router = Router();

router.get("/", async (req, res, next) => {
  try {
    const entity = searchEntitySchema.parse(req.query.entity as string);
    const name = String(req.query.name ?? "").trim();
    if (!name) {
      return res.status(400).json({ error: "Campo 'name' é obrigatório" });
    }

    const { page, page_size } = paginationSchema.parse(req.query);
    const skip = (page - 1) * page_size;
    const where = { nome: { contains: name, mode: "insensitive" } } as any;

    if (entity === "continente") {
      const total = await prisma.continente.count({ where });
      const items = await prisma.continente.findMany({ where, skip, take: page_size, orderBy: { nome: "asc" } });
      return res.json({ entity, page, page_size, total, items });
    }

    if (entity === "pais") {
      const total = await prisma.pais.count({ where });
      const items = await prisma.pais.findMany({
        where,
        skip,
        take: page_size,
        orderBy: { nome: "asc" },
        include: { continente: true },
      });
      return res.json({ entity, page, page_size, total, items });
    }

    const total = await prisma.cidade.count({ where });
    const items = await prisma.cidade.findMany({
      where,
      skip,
      take: page_size,
      orderBy: { nome: "asc" },
      include: { pais: { include: { continente: true } } },
    });
    return res.json({ entity, page, page_size, total, items });
  } catch (error) {
    next(error);
  }
});

export default router;
