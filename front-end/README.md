# Financy — Front-end

Aplicação React para gerenciar transações e categorias, consumindo a API GraphQL de `../back-end`.

## Stack

- React 19 + TypeScript, Vite (sem framework)
- GraphQL com Apollo Client
- TailwindCSS v4 + componentes no estilo shadcn (Radix UI)
- React Hook Form + Zod
- React Router, Sonner (toasts), Lucide (ícones)

## Como rodar

```bash
cp .env.example .env   # VITE_BACKEND_URL=http://localhost:4000/graphql
npm install
npm run dev            # http://localhost:5173
```

A API precisa estar rodando (veja `../back-end/CLAUDE.md`).

## Scripts

- `npm run dev`: servidor de desenvolvimento
- `npm run build`: typecheck (`tsc -b`) + build de produção
- `npm run lint`: Biome (lint, formatação e ordenação de imports)
- `npm run lint:fix`: aplica as correções automáticas do Biome
- `npm run format`: só formata
- `npm run preview`: serve o build

## Páginas

| Rota            | Descrição                                                          |
| --------------- | ------------------------------------------------------------------ |
| `/`             | Login (deslogado) ou Dashboard (logado)                            |
| `/signup`       | Criação de conta                                                   |
| `/transactions` | Listagem com busca, filtros (tipo, categoria, período) e paginação |
| `/categories`   | Resumo e cards das categorias                                      |
| `/profile`      | Edição do nome e logout                                            |

Modais: **Nova/Editar transação** e **Nova/Editar categoria**, além da confirmação de exclusão.

## Estrutura

```
src/
  components/ui/   # primitivos (Button, Input, Select, Dialog, Card, Field...)
  components/      # componentes da aplicação (Header, dialogs, tags...)
  contexts/        # AuthProvider (token no localStorage + query `me`)
  graphql/         # operações (queries/mutations/fragments) e tipos
  hooks/           # useTransactions, useCategories, mutações de exclusão
  lib/             # Apollo Client, formatação, estilos de categoria, utils
  pages/           # uma página por rota
  routes.tsx       # rotas e proteção de acesso
```

## Observações

- O token JWT fica no `localStorage`. Se a API responder `UNAUTHENTICATED`, a sessão é limpa e o usuário volta para o login.
- Após cada mutação, as queries `Transactions` e `Categories` são recarregadas para manter dashboard, listas e contagens em sincronia.
- Categorias têm descrição, ícone e cor escolhidos no modal. As chaves de ícone/cor ficam em `src/lib/category-style.ts` e precisam bater com as aceitas pela API (`back-end/src/use-cases/shared/category-input.ts`).
- "Lembrar-me" no login: marcado guarda o token no `localStorage`; desmarcado, no `sessionStorage` (sessão acaba ao fechar o navegador).
- O layout de referência (Figma exportado) está em `design/`.
- Datas são enviadas ao meio-dia UTC e exibidas em UTC, para não mudarem de dia por causa do fuso.
