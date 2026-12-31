# ADR 001 — Monólito modular e infraestrutura Compose

**Status** · Aprovado no prompt mestre

O app atende um titular e precisa de operações financeiras transacionais e implantação simples. O backend será um monólito NestJS em TypeScript com módulos por domínio. Controllers e jobs acionam casos de uso. Domínio e aplicação têm fronteiras pragmáticas com a infraestrutura. Pluggy, persistência e outros serviços externos entram por adaptadores. Os contratos entre app e API ficam no monorepo PNPM Workspaces. Entidades persistentes e segredos ficam no servidor.

Docker Compose organiza a infraestrutura. Caddy fornece o ingress HTTPS em produção. NestJS, Keycloak e PostgreSQL têm configuração por ambiente. PostgreSQL e interfaces administrativas ficam em rede ou acesso restrito. A viabilidade na VPS de referência será medida antes da implantação.

A aplicação e os jobs podem compartilhar o mesmo deploy inicial. O banco mantém o estado dos jobs e a coordenação de execução. A FIN-01 valida a configuração do workspace com Metro e Gradle. A FIN-21 mede recursos e testa restauração.
