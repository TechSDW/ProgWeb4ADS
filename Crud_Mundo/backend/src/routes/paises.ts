import { Router } from "express";
import { prisma } from "../prisma";
import { paisSchema, paginationSchema } from "../validators";
import { buildFlagUrl, getCountryDataByIso2, normalizeIso2 } from "../services/externalApis";

const router = Router();

async function resolveFlagUrl(codigoIso2: string | null | undefined) {
  if (!codigoIso2) {
    return null;
  }

  const countryData = await getCountryDataByIso2(codigoIso2);
  if (countryData) {
    const flags = countryData.flags;
    return flags?.png ?? flags?.svg ?? null;
  }

  return buildFlagUrl(codigoIso2);
}

router.post("/", async (req, res, next) => {
  try {
    const payload = paisSchema.parse(req.body);
    const continente = await prisma.continente.findUnique({ where: { id: payload.continente_id } });
    if (!continente) {
      return res.status(404).json({ error: "Continente não encontrado" });
    }

    const countryData = payload.codigo_iso2 ? await getCountryDataByIso2(payload.codigo_iso2) : null;
    let idiomaText = payload.idioma ?? null;
    let moedaText = payload.moeda ?? null;

    if (countryData) {
      const languages = (countryData.languages ?? {}) as Record<string, string>;
      const currencies = (countryData.currencies ?? {}) as Record<string, any>;

      if (Object.keys(languages).length > 0) {
        const [code, name] = Object.entries(languages)[0];
        idiomaText = `${payload.idioma ?? name}${code ? ` (${code})` : ""}`;
      }

      if (Object.keys(currencies).length > 0) {
        const [code, currency] = Object.entries(currencies)[0];
        const currencyName = currency?.name ?? "";
        moedaText = `${payload.moeda ?? currencyName}${code ? ` (${code})` : ""}`;
      }
    }

    const codigoIso2 = normalizeIso2(payload.codigo_iso2);
    const pais = await prisma.pais.create({
      data: {
        nome: payload.nome,
        populacao: payload.populacao,
        idioma: idiomaText,
        moeda: moedaText,
        codigoIso2,
        flagUrl: await resolveFlagUrl(payload.codigo_iso2),
        continenteId: payload.continente_id,
      },
    });

    return res.status(201).json(pais);
  } catch (error) {
    next(error);
  }
});

router.get("/", async (req, res, next) => {
  try {
    const { page, page_size } = paginationSchema.parse(req.query);
    const skip = (page - 1) * page_size;
    const total = await prisma.pais.count();
    const items = await prisma.pais.findMany({
      skip,
      take: page_size,
      orderBy: { nome: "asc" },
      include: { continente: true },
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
    const total = await prisma.pais.count({ where });
    const items = await prisma.pais.findMany({
      where,
      skip,
      take: page_size,
      orderBy: { nome: "asc" },
      include: { continente: true },
    });
    return res.json({ page, page_size, total, items });
  } catch (error) {
    next(error);
  }
});

router.put("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const payload = paisSchema.parse(req.body);
    const existing = await prisma.pais.findUnique({ where: { id } });
    if (!existing) {
      return res.status(404).json({ error: "País não encontrado" });
    }

    const continente = await prisma.continente.findUnique({ where: { id: payload.continente_id } });
    if (!continente) {
      return res.status(404).json({ error: "Continente não encontrado" });
    }

    const countryData = payload.codigo_iso2 ? await getCountryDataByIso2(payload.codigo_iso2) : null;
    let idiomaText = payload.idioma ?? null;
    let moedaText = payload.moeda ?? null;

    if (countryData) {
      const languages = (countryData.languages ?? {}) as Record<string, string>;
      const currencies = (countryData.currencies ?? {}) as Record<string, any>;

      if (Object.keys(languages).length > 0) {
        const [code, name] = Object.entries(languages)[0];
        idiomaText = `${payload.idioma ?? name}${code ? ` (${code})` : ""}`;
      }

      if (Object.keys(currencies).length > 0) {
        const [code, currency] = Object.entries(currencies)[0];
        const currencyName = currency?.name ?? "";
        moedaText = `${payload.moeda ?? currencyName}${code ? ` (${code})` : ""}`;
      }
    }

    const codigoIso2 = normalizeIso2(payload.codigo_iso2);
    const updated = await prisma.pais.update({
      where: { id },
      data: {
        nome: payload.nome,
        populacao: payload.populacao,
        idioma: idiomaText,
        moeda: moedaText,
        codigoIso2,
        flagUrl: await resolveFlagUrl(payload.codigo_iso2),
        continenteId: payload.continente_id,
      },
    });

    return res.json(updated);
  } catch (error) {
    next(error);
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const existing = await prisma.pais.findUnique({ where: { id } });
    if (!existing) {
      return res.status(404).json({ error: "País não encontrado" });
    }

    await prisma.pais.delete({ where: { id } });
    return res.json({ success: true });
  } catch (error) {
    next(error);
  }
});

export default router;
