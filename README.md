# AU Backend

API backend construída com NestJS + Prisma para gerenciamento de tarefas (kanban, dashboard e histórico de mudanças de status).

## Contexto do desafio

Este projeto implementa uma API para gestão de tarefas com foco em:

- criação e atualização de tarefas;
- organização por status (kanban);
- consolidação para dashboard;
- rastreabilidade de mudanças por histórico.

## Objetivo da entrega

Entregar uma API simples, legível e evolutiva, com separação de responsabilidades, validação de entrada e persistência relacional.

## Escopo implementado

- `POST /tasks` para criação de tarefa;
- `PATCH /tasks/:id` para atualização e transição de status;
- `GET /tasks/kanban` para agrupamento por status;
- `GET /tasks/dashboard` para visão consolidada;
- `GET /tasks/history` para histórico de alterações;
- `GET /health` para healthcheck da aplicação.

## Tecnologias

- Node.js
- NestJS
- Prisma ORM
- PostgreSQL
- Jest (testes)

## Arquitetura e organização

O projeto segue uma divisão orientada a casos de uso:

- `src/controllers`: camada HTTP (entrada/saída);
- `src/use-cases`: regras de aplicação por funcionalidade;
- `src/repositories`: abstrações e implementações de persistência;
- `src/entities`: DTOs e contratos de entrada;
- `prisma/`: schema e histórico de migrações.

Essa estrutura facilita testes unitários em regra de negócio e troca de implementação de repositório sem impacto na camada HTTP.

## Pré-requisitos

- Node.js **20+** (recomendado)
- npm
- PostgreSQL em execução localmente (ou via Docker)

## Variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto com:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/au_backend?schema=public"
PORT=3000
```

### Detalhes

- `DATABASE_URL` (obrigatória): string de conexão do PostgreSQL usada pelo Prisma e pela aplicação.
- `PORT` (opcional): porta HTTP da API. Se não informar, usa `3000`.

## Instalação

```bash
npm install
```

## Preparar banco de dados

Depois de configurar `.env`, rode as migrações e gere o client Prisma:

```bash
npx prisma migrate dev
npx prisma generate
```

> Observação: `migrate dev` normalmente já dispara generate, mas manter o `prisma generate` explícito evita problemas.

## Rodar em desenvolvimento

```bash
npm run start:dev
```

API disponível em:

- `http://localhost:3000` (ou a porta definida em `PORT`)

## Scripts úteis

```bash
# desenvolvimento (watch)
npm run start:dev

# start padrão
npm run start

# build
npm run build

# produção (após build)
npm run start:prod

# lint
npm run lint

# testes unitários
npm run test

# testes e2e
npm run test:e2e

# cobertura
npm run test:cov
```

## Endpoints principais

- `GET /health` - healthcheck
- `POST /tasks` - cria tarefa
- `GET /tasks/kanban` - board kanban agrupado por status
- `GET /tasks/dashboard` - visão de dashboard
- `PATCH /tasks/:id` - atualiza tarefa/status
- `GET /tasks/history` - histórico de mudanças

## Regras e validações relevantes

- `CreateTaskDto` exige `title` e `description`.
- Atualização de status aceita apenas `TODO`, `IN_PROGRESS` e `DONE`.
- A API aplica `ValidationPipe` global com `whitelist`, removendo campos não permitidos.
- Alterações de status alimentam histórico (`TaskHistory`), incluindo comentário.

## Fluxo recomendado (primeira execução)

1. Criar `.env`
2. `npm install`
3. Subir PostgreSQL
4. `npx prisma migrate dev`
5. `npx prisma generate`
6. `npm run start:dev`
7. Testar `GET /health`

## PostgreSQL rápido com Docker (opcional)

Se você não tiver PostgreSQL local, pode subir um container:

```bash
docker run --name au-postgres \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_DB=au_backend \
  -p 5432:5432 \
  -d postgres:16
```

Depois use no `.env`:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/au_backend?schema=public"
```

## Troubleshooting

- Erro de `DATABASE_URL` ausente:
  - Verifique se existe `.env` na raiz e se a variável está definida.
- Erro ao importar Prisma Client (`src/generated/prisma`):
  - Rode `npx prisma generate`.
- Erro de conexão com banco:
  - Confirme se o PostgreSQL está ativo e credenciais/porta da `DATABASE_URL` estão corretas.

## Decisões técnicas e trade-offs

- NestJS foi adotado para padronizar estrutura, injeção de dependência e validação.
- Prisma foi adotado para produtividade em modelagem, migrações e acesso ao banco.
- PostgreSQL foi escolhido por consistência relacional e suporte robusto a ambientes reais.
- O projeto prioriza clareza e simplicidade; não há autenticação/autorização no escopo atual.

## Melhorias sugeridas (próximos passos)

- adicionar autenticação/autorização (JWT + RBAC);
- implementar paginação e filtros nos endpoints de listagem/histórico;
- incluir documentação OpenAPI/Swagger;
- ampliar cobertura de testes e2e para fluxos de erro e bordas;
- adicionar observabilidade (logs estruturados, métricas e tracing).
