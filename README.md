# Dra. Rita Galvão — Advocacia

Site institucional de advocacia desenvolvido pela **RaizDigital** com TanStack Start, React, TypeScript, Tailwind CSS e Supabase.

## Stack

- **Framework:** TanStack Start + TanStack Router + Vite
- **UI:** React 19, Tailwind CSS v4 e Radix UI
- **Banco / Backend:** Supabase + Drizzle ORM
- **Testes e Qualidade:** Vitest, ESLint e Prettier

## Como rodar localmente

Configure as variáveis de ambiente em `.env` (`VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_SERVICE_ROLE_KEY` e `DATABASE_URL` para migrações) e execute:

```sh
bun install
bun run dev
```

## Scripts disponíveis

- `bun run dev` — inicia o servidor de desenvolvimento
- `bun run build` — gera o build de produção
- `bun run preview` — pré-visualiza o build localmente
- `bun run test` — executa os testes com Vitest
- `bun run lint` — executa o ESLint
- `bun run format` — formata o código com Prettier
