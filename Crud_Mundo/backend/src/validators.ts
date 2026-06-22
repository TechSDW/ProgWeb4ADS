import { z } from "zod";

export const paginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  page_size: z.coerce.number().int().min(1).max(100).default(10),
});

export const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export const continenteSchema = z.object({
  nome: z.string().min(1),
  descricao: z.string().optional().nullable(),
});

export const paisSchema = z.object({
  nome: z.string().min(1),
  populacao: z.string().optional().nullable(),
  idioma: z.string().optional().nullable(),
  moeda: z.string().optional().nullable(),
  codigo_iso2: z.string().optional().nullable(),
  continente_id: z.string().min(1),
});

export const cidadeSchema = z.object({
  nome: z.string().min(1),
  populacao: z.string().optional().nullable(),
  latitude: z.number().optional().nullable(),
  longitude: z.number().optional().nullable(),
  pais_id: z.string().min(1),
});

export const searchEntitySchema = z.enum(["continente", "pais", "cidade"]);

export type PaginatedResult<T> = {
  page: number;
  page_size: number;
  total: number;
  items: T[];
};
