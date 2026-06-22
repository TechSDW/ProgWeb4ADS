import { Router } from "express";
import { prisma } from "../prisma";
import { cidadeSchema, paginationSchema } from "../validators";
import { buildStaticMapImageUrl, getCountryDataByIso2, getWeatherByCityName } from "../services/externalApis";

const router = Router();

router.post("/", async (req, res, next) => {
  try {
    const payload = cidadeSchema.parse(req.body);
    const pais = await prisma.pais.findUnique({ where: { id: payload.pais_id } });
    if (!pais) {
      return res.status(404).json({ error: "País não encontrado" });
    }

    const countryIso2 = payload.pais_id ? await getCountryDataByIso2(pais.codigoIso2 ?? undefined).then((data) => data?.cca2 ?? pais.codigoIso2) : pais.codigoIso2;
    const weatherData = await getWeatherByCityName(payload.nome, countryIso2 ?? undefined);
    const mapImageUrl = buildStaticMapImageUrl(payload.latitude, payload.longitude);

    const cidade = await prisma.cidade.create({
      data: {
        nome: payload.nome,
        populacao: payload.populacao,
        latitude: payload.latitude,
        longitude: payload.longitude,
        weather: weatherData ? JSON.stringify(weatherData) : null,
        weatherTemp: weatherData?.temp ?? null,
        mapImageUrl,
        paisId: payload.pais_id,
      },
    });

    return res.status(201).json(cidade);
  } catch (error) {
    next(error);
  }
});

router.get("/", async (req, res, next) => {
  try {
    const { page, page_size } = paginationSchema.parse(req.query);
    const skip = (page - 1) * page_size;
    const total = await prisma.cidade.count();
    const items = await prisma.cidade.findMany({
      skip,
      take: page_size,
      orderBy: { nome: "asc" },
      include: { pais: { include: { continente: true } } },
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
    const total = await prisma.cidade.count({ where });
    const items = await prisma.cidade.findMany({
      where,
      skip,
      take: page_size,
      orderBy: { nome: "asc" },
      include: { pais: { include: { continente: true } } },
    });
    return res.json({ page, page_size, total, items });
  } catch (error) {
    next(error);
  }
});

router.put("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const payload = cidadeSchema.parse(req.body);
    const existing = await prisma.cidade.findUnique({ where: { id } });
    if (!existing) {
      return res.status(404).json({ error: "Cidade não encontrada" });
    }

    const pais = await prisma.pais.findUnique({ where: { id: payload.pais_id } });
    if (!pais) {
      return res.status(404).json({ error: "País não encontrado" });
    }

    const countryIso2 = payload.pais_id ? await getCountryDataByIso2(pais.codigoIso2 ?? undefined).then((data) => data?.cca2 ?? pais.codigoIso2) : pais.codigoIso2;
    const weatherData = await getWeatherByCityName(payload.nome, countryIso2 ?? undefined);
    const mapImageUrl = buildStaticMapImageUrl(payload.latitude, payload.longitude);

    const updated = await prisma.cidade.update({
      where: { id },
      data: {
        nome: payload.nome,
        populacao: payload.populacao,
        latitude: payload.latitude,
        longitude: payload.longitude,
        weather: weatherData ? JSON.stringify(weatherData) : null,
        weatherTemp: weatherData?.temp ?? null,
        mapImageUrl,
        paisId: payload.pais_id,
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
    const existing = await prisma.cidade.findUnique({ where: { id } });
    if (!existing) {
      return res.status(404).json({ error: "Cidade não encontrada" });
    }

    await prisma.cidade.delete({ where: { id } });
    return res.json({ success: true });
  } catch (error) {
    next(error);
  }
});

export default router;
