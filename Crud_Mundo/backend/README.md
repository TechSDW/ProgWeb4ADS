# Backend CRUD Mundo

API em Python com FastAPI + Prisma + PostgreSQL.

## 1) Instalação

```bash
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
```

## 2) Configuração

1. Copie `.env.example` para `.env`.
2. Ajuste `DATABASE_URL`, `JWT_SECRET` e as chaves de API externas.

## 3) Prisma + banco

```bash
prisma generate
prisma db push
```

## 4) Rodar a API

```bash
uvicorn app.main:app --reload
```

## Endpoints principais

- `POST /auth/register`
- `POST /auth/login`
- `GET /health`
- CRUD:
  - `/continentes`
  - `/paises`
  - `/cidades`
- Busca paginada por nome:
  - `/search?entity=continente|pais|cidade&name=...&page=1&page_size=10`

## APIs externas utilizadas

- Clima: OpenWeather API (campo `weather` e `weatherTemp` em cidades)
- Bandeiras: REST Countries API e FlagCDN usando `codigo_iso2` em países
- Imagem de mapa: OpenStreetMap Static Map (campo `mapImageUrl` em cidades)
