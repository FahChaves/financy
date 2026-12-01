# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Back-end de uma API GraphQL para gerenciamento de finanças pessoais. Regras de negócio e requisitos completos estão em `funcionalidades.txt` (em português). Stack: TypeScript, GraphQL (Apollo Server sobre Fastify), Prisma, PostgreSQL 16 (via Docker), CORS habilitado. Biome para lint e formatação. O front-end fica em `../front-end` (React + Vite + Apollo Client).

## Commands

- `npm install` — instala dependências.
- `docker compose up -d` — sobe o Postgres local na porta **5433** (o host 5432 costuma estar ocupado por outros containers).
- `cp .env.example .env` — depois preencher `JWT_SECRET` e `DATABASE_URL` (ex.: `postgresql://postgres:postgres@localhost:5433/financy?schema=public`).
- `npx prisma migrate dev --name <nome>` — cria/aplica migrations em `prisma/migrations` e gera o client.
- `npm run lint` — Biome (`biome check .`): lint, formatação e ordenação de imports. **É o padrão de qualidade do projeto; rode antes de considerar uma mudança pronta.**
- `npm run lint:fix` — aplica as correções automáticas do Biome (`biome check --write .`).
- `npm run format` — só formata (`biome format --write .`).
- `npm run prisma:generate` — regenera o Prisma Client após mudar `prisma/schema.prisma`.
- `npm run dev` — sobe o servidor com `tsx watch` em `src/server.ts` (GraphQL em `/graphql`, healthcheck em `/health`, porta `PORT`, padrão 4000).
- `npm run build` — roda `prisma generate` e depois `tsc` (saída em `dist/`).
- `npm start` — executa `dist/server.js` (requer `npm run build` antes).
- `npm run prisma:studio` — interface visual do banco.

Não há scripts de testes configurados no `package.json`. Não invente comandos para isso; se forem adicionados, atualize esta seção.

## Convenções de código

- **Biome é o formatador e linter padrão.** Estilo: 2 espaços, aspas simples, ponto e vírgula, vírgula final, largura 100. Não configure formatação em outro lugar (ex.: Prettier, ESLint) sem combinar antes.
- Use `import type` para importar apenas tipos (o Biome aplica isso nos arquivos).

## Padrão de arquitetura (obrigatório)

A regra de negócio fica nos **use-cases**; os **resolvers** são apenas a camada de transporte GraphQL.

- **`src/graphql/resolvers/<domínio>/<domínio>.resolver.ts`** — um arquivo por domínio (`auth`, `categories`, `transactions`) com os `Query`, `Mutation` e field resolvers daquele tipo. Resolver é fino: chama `requireUser(ctx)` quando precisa de login, delega ao use-case e retorna. **Não acessa o Prisma e não contém validação de negócio.** `resolvers/index.ts` apenas faz o merge dos domínios.
- **`src/use-cases/<domínio>/<ação>.ts`** — um use-case por arquivo, uma função exportada, nomeada pela ação (`create-transaction.ts` → `createTransaction`). Contém validações, regras e acesso ao Prisma. Quando a operação é do usuário logado, `userId` é o primeiro argumento. Os tipos de input do domínio ficam em `use-cases/<domínio>/types.ts`.
- **`src/use-cases/shared/`** — erros de domínio (`AppError`, `badInput`, `notFound`, `unauthenticated` em `errors.ts`), `parseDate`, e helpers de ownership (`findOwnedCategory`, `findOwnedTransaction`).
- **`src/graphql/context.ts`** — `Context` e `requireUser`. **`src/graphql/format-error.ts`** — traduz `AppError` para erro GraphQL com `extensions.code`.
- **`src/lib/`** — infraestrutura: singleton do Prisma (`prisma.ts`) e JWT (`auth.ts`).

Regras de dependência:

- Use-cases **não** importam nada de `graphql/` e lançam apenas `AppError` (nunca `GraphQLError`).
- Resolvers **não** importam `prisma` nem `lib/prisma`.
- Use-cases de um domínio podem usar helpers de `use-cases/shared/`; use-cases de domínios diferentes podem se chamar (ex.: `Category.transactions` chama `listTransactions`).

**Para adicionar uma operação:** criar `use-cases/<domínio>/<ação>.ts` → expor no resolver do domínio → declarar no `typeDefs.ts`. Só altere `resolvers/index.ts` ao criar um novo domínio.

## Architecture — pontos que exigem leitura de vários arquivos

**Fluxo de uma requisição:** `src/server.ts` monta o Fastify (com `@fastify/cors`) e o ApolloServer (com `formatError` e `fastifyApolloDrainPlugin`), registrado via `@as-integrations/fastify`. Em `/graphql`, a função `context` lê `Authorization: Bearer <jwt>` via `getUserIdFromAuthHeader` (`src/lib/auth.ts`) e produz `Context = { userId: string | null }`. Token inválido não gera erro HTTP: o `userId` fica `null` e o resolver decide, via `requireUser`, se exige login.

**Autorização é por use-case, não por middleware.** Toda operação que acessa dados recebe `userId` e filtra por ele. Para registros existentes, use `findOwnedCategory` / `findOwnedTransaction` (`use-cases/shared/ownership.ts`), que lançam `NOT_FOUND` se o registro não for do usuário. Nunca buscar por `id` sem também filtrar por `userId`.

**Schema GraphQL e Prisma são espelhos manuais.** `src/graphql/typeDefs.ts` é o contrato público; `prisma/schema.prisma` define o banco. Mantenha em sincronia:

- `TransactionType` é enum no GraphQL, mas `Transaction.type` é `String` no Prisma. A validação é feita pelo GraphQL; se passar a usar `enum` no Prisma, atualize os dois lados.
- Datas são `DateTime` no Prisma e serializadas como string ISO pelos field resolvers (`Transaction.date`, `User.createdAt`). Ao expor um novo campo de data, faça o mesmo.

**Semântica de `updateTransaction`:** em `TransactionUpdateInput`, campo ausente (`undefined`) não altera o valor, enquanto `categoryId: null` remove a categoria. Essa distinção é repassada direto ao Prisma; preserve-a.

**Erros:** use-cases lançam `badInput`, `notFound` ou `unauthenticated`. `format-error.ts` os converte em códigos `BAD_USER_INPUT`, `NOT_FOUND` e `UNAUTHENTICATED`. Erros inesperados (não-`AppError`) passam sem tradução.

**Exclusão em cascata:** apagar um `User` apaga categorias e transações (`onDelete: Cascade`); apagar uma `Category` apenas zera `categoryId` das transações (`onDelete: SetNull`). Não replique essas regras no código.

**Configuração e ordem de import:** `src/config/env.ts` lê `JWT_SECRET` e `DATABASE_URL` no momento do import e lança erro se faltarem. `src/server.ts` importa `dotenv/config` como primeiro import para carregar o `.env` antes. Preserve essa ordem.

**Prisma client** é um singleton em `src/lib/prisma.ts`; importe-o dali, não crie novos `PrismaClient`.

**Tokens:** JWT assinado com `JWT_SECRET`, expira em 7 dias, `sub` carrega o id do usuário.

## Regras de negócio relevantes

- Usuário só vê e gerencia suas próprias categorias e transações.
- Nomes de categoria são únicos por usuário (validado no use-case e por `@@unique([userId, name])`).
- Valor de transação deve ser maior que zero; descrição não pode ser vazia após `trim`.
- E-mail é normalizado em minúsculas; senha tem mínimo de 8 caracteres.
- `updateProfile` altera só o nome do usuário logado (o e-mail não pode ser alterado).
- Categoria tem `description` (opcional, até 200 caracteres), `icon` e `color`. Ícone e cor são chaves de texto validadas contra as listas `CATEGORY_ICONS` / `CATEGORY_COLORS` em `use-cases/shared/category-input.ts` (no Prisma são `String` com default `tag` / `green`). O front tem o mesmo mapa em `front-end/src/lib/category-style.ts`: ao adicionar uma chave, atualize os dois lados.
- Em `CategoryInput`, `icon`/`color`/`description` ausentes (`undefined`) não alteram o valor no update; `description: null` ou vazia remove a descrição.
