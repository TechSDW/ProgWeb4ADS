# CRUD Mundo

Projeto de exemplo com frontend em React/Vite e backend em TypeScript com Express e Prisma.

## Links importantes

- Planilha com Testes Unitários:
  - https://docs.google.com/spreadsheets/d/10IDs8oy8yjZ0AkFiEORd-oMRKFrxlZN_LMBkew4MoLc/edit?usp=sharing
- Vídeo de apresentação:
  - https://youtu.be/uetj31AJsxg

## Estrutura do projeto

- `backend/` - API em TypeScript usando Express e Prisma
- `frontend/` - aplicação React com Vite

## Instalação do backend

1. Entre na pasta do backend:

```bash
cd backend
```

2. Instale as dependências:

```bash
npm install
```

3. Copie o arquivo de ambiente:

```bash
copy .env.example .env
```

4. Atualize as variáveis de ambiente em `.env`:

- `DATABASE_URL`
- `JWT_SECRET`
- `OPENWEATHER_API_KEY`

5. Gere o cliente Prisma e atualize o esquema no banco:

```bash
npx prisma generate
npx prisma db push
```

6. Inicie o backend:

```bash
npm run dev
```

## Instalação do frontend

1. Entre na pasta do frontend:

```bash
cd frontend
```

2. Instale as dependências:

```bash
npm install
```

3. Inicie a aplicação:

```bash
npm run dev
```

## Observações finais

- O backend está pronto para rodar em `http://localhost:4000` por padrão.
- O frontend usa o backend para operações de CRUD em continentes, países e cidades.
- Certifique-se de que o PostgreSQL esteja rodando e que `DATABASE_URL` esteja corretamente configurado.
