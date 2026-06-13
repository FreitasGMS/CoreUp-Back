# CoreUp Back

Backend em Next.js com rotas de API, Prisma e SQLite local.

## Como rodar

```bash
npm install
copy .env.example .env
npm run db:init
npm run dev
```

Por padrao, o banco local fica em `prisma/dev.db` e nao entra no Git.

## Scripts

- `npm run dev`: inicia o servidor de desenvolvimento
- `npm run build`: gera o Prisma Client e faz o build
- `npm run start`: inicia o build de producao
- `npm run db:init`: cria o banco SQLite local
- `npm run prisma:generate`: gera o Prisma Client
