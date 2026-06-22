# Backend CRUD Mundo

API em TypeScript com Express + Prisma + PostgreSQL.

## Requisitos

- Node.js 18 ou superior
- PostgreSQL

## Instalação

1. Entre na pasta do backend:

```bash
cd backend
```

2. Instale as dependências:

```bash
npm install
```

3. Gere o cliente Prisma:

```bash
npx prisma generate
```

4. Crie ou atualize o esquema no banco de dados:

```bash
npx prisma db push
```

## Configuração

1. Copie o arquivo de exemplo:

```bash
copy .env.example .env
```

2. Atualize as variáveis em `.env`:

- `DATABASE_URL`
- `JWT_SECRET`
- `OPENWEATHER_API_KEY`

## Executar o backend em desenvolvimento

```bash
npm run dev
```

## Executar em produção

```bash
npm run build
npm start
```

## Endpoints principais

- `POST /auth/register`
- `POST /auth/login`
- `GET /health`
- CRUD:
  - `/continentes`
  - `/paises`
  - `/cidades`
- Busca global:
  - `/search?entity=continente|pais|cidade&name=...&page=1&page_size=10`

## APIs externas utilizadas

- OpenWeather API
- REST Countries API
- FlagCDN
- OpenStreetMap Static Map
