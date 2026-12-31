# ADR 006 — Prisma sobre PostgreSQL

**Status** · Aprovado explicitamente pelo titular na FIN-00

O backend usará Prisma Client e Prisma Migrate com PostgreSQL. O cliente gerado oferece operações tipadas para persistência e consultas de contas, categorias e transações. Os adaptadores do backend encapsulam o cliente e mapeiam entidades e valores para o domínio.

Migrations SQL versionadas serão revisadas antes da aplicação. Usaremos transações e constraints reais para idempotência, consistência financeira e isolamento. Operações específicas do PostgreSQL, como buscar trabalho de uma fila com locks de linha, podem usar SQL parametrizado dentro do adaptador e da transação apropriada. Testes de integração cobrirão essas operações no PostgreSQL. [Prisma Client](https://www.prisma.io/docs/orm/prisma-client) · [Prisma Migrate](https://www.prisma.io/docs/orm/v7/prisma-migrate/workflows/customizing-migrations) · [Consultas SQL](https://www.prisma.io/docs/orm/v7/prisma-client/using-raw-sql/raw-queries)

Consideramos Drizzle pela proximidade do query builder com SQL. O titular escolheu Prisma após comparar a ergonomia de CRUD e as operações específicas do PostgreSQL. A fundação FIN-01 valida os aplicativos básicos. A configuração do Prisma e as primeiras migrations entram nas issues que precisam de persistência.
