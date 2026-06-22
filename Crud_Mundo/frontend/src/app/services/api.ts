const API_BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:4000';

export type EntityType = 'continente' | 'pais' | 'cidade';

export interface PaginatedResponse<T> {
  page: number;
  page_size: number;
  total: number;
  items: T[];
}

export interface Continente {
  id: string;
  nome: string;
  descricao?: string | null;
}

export interface Pais {
  id: string;
  nome: string;
  populacao?: string | null;
  idioma?: string | null;
  moeda?: string | null;
  codigoIso2?: string | null;
  flagUrl?: string | null;
  continenteId: string;
  continente?: Continente | null;
}

export interface Cidade {
  id: string;
  nome: string;
  populacao?: string | null;
  latitude?: number | null;
  longitude?: number | null;
  weather?: string | null;
  weatherTemp?: number | null;
  mapImageUrl?: string | null;
  paisId: string;
  pais?: (Pais & { continente?: Continente | null }) | null;
}

export interface ContinentePayload {
  nome: string;
  descricao?: string | null;
}

export interface PaisPayload {
  nome: string;
  populacao?: string | null;
  idioma?: string | null;
  moeda?: string | null;
  codigo_iso2?: string | null;
  continente_id: string;
}

export interface CidadePayload {
  nome: string;
  populacao?: string | null;
  latitude?: number | null;
  longitude?: number | null;
  pais_id: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  user: {
    id: string;
    email: string;
  };
}

const buildQuery = (params: Record<string, string | number | undefined>) => {
  const searchParams = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== '') {
      searchParams.set(key, String(value));
    }
  });

  const query = searchParams.toString();
  return query ? `?${query}` : '';
};

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers ?? {}),
    },
    ...init,
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || `Request failed with status ${response.status}`);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}

export const listContinentes = (page = 1, pageSize = 10) =>
  request<PaginatedResponse<Continente>>(`/continentes${buildQuery({ page, page_size: pageSize })}`);

export const searchContinentes = (name: string, page = 1, pageSize = 10) =>
  request<PaginatedResponse<Continente>>(`/continentes/search${buildQuery({ name, page, page_size: pageSize })}`);

export const createContinente = (payload: ContinentePayload) =>
  request<Continente>('/continentes', { method: 'POST', body: JSON.stringify(payload) });

export const updateContinente = (id: string, payload: ContinentePayload) =>
  request<Continente>(`/continentes/${id}`, { method: 'PUT', body: JSON.stringify(payload) });

export const deleteContinente = (id: string) =>
  request<{ success: boolean }>(`/continentes/${id}`, { method: 'DELETE' });

export const listPaises = (page = 1, pageSize = 10) =>
  request<PaginatedResponse<Pais>>(`/paises${buildQuery({ page, page_size: pageSize })}`);

export const searchPaises = (name: string, page = 1, pageSize = 10) =>
  request<PaginatedResponse<Pais>>(`/paises/search${buildQuery({ name, page, page_size: pageSize })}`);

export const createPais = (payload: PaisPayload) =>
  request<Pais>('/paises', { method: 'POST', body: JSON.stringify(payload) });

export const updatePais = (id: string, payload: PaisPayload) =>
  request<Pais>(`/paises/${id}`, { method: 'PUT', body: JSON.stringify(payload) });

export const deletePais = (id: string) =>
  request<{ success: boolean }>(`/paises/${id}`, { method: 'DELETE' });

export const listCidades = (page = 1, pageSize = 10) =>
  request<PaginatedResponse<Cidade>>(`/cidades${buildQuery({ page, page_size: pageSize })}`);

export const searchCidades = (name: string, page = 1, pageSize = 10) =>
  request<PaginatedResponse<Cidade>>(`/cidades/search${buildQuery({ name, page, page_size: pageSize })}`);

export const createCidade = (payload: CidadePayload) =>
  request<Cidade>('/cidades', { method: 'POST', body: JSON.stringify(payload) });

export const updateCidade = (id: string, payload: CidadePayload) =>
  request<Cidade>(`/cidades/${id}`, { method: 'PUT', body: JSON.stringify(payload) });

export const deleteCidade = (id: string) =>
  request<{ success: boolean }>(`/cidades/${id}`, { method: 'DELETE' });

export const searchByEntity = (entity: EntityType, term: string, page = 1, pageSize = 10) => {
  if (entity === 'continente') {
    return searchContinentes(term, page, pageSize);
  }
  if (entity === 'pais') {
    return searchPaises(term, page, pageSize);
  }
  return searchCidades(term, page, pageSize);
};

export const login = (payload: LoginPayload) =>
  request<AuthResponse>('/auth/login', { method: 'POST', body: JSON.stringify(payload) });
