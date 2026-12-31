# FIN-00 · Planejamento e organização

**Status** · Done, aprovado explicitamente pelo titular. A FIN-01 foi autorizada.  
**Inspeção** · 31/12/2026

## Escopo e entregas

MVP Android, em pt-BR, para um titular. O fluxo central reúne lançamentos manuais, captura autorizada de notificações, leitura pelo Pluggy Passport e contingência por OFX. Notificações podem criar registros provisórios. A conciliação confirma correspondências inequívocas e encaminha ambiguidade para revisão. Extrato, cartões, faturas, orçamento e dashboard se apoiam no mesmo núcleo financeiro. Inter, quando indisponível no Pluggy, continua com conta manual, captura autorizada e OFX na etapa correspondente.

O [backlog](../backlog.md) registra 23 issues e suas dependências. Os [ADRs iniciais](../adr/README.md) registram as decisões já aprovadas no prompt. Os [diagramas C4](../architecture/c4.md) mostram o contexto e os contêineres. O [AGENTS.md](../../AGENTS.md) reúne o ciclo de trabalho e a política de publicação.

## Stack do planejamento

Linhas candidatas consultadas em 31/12/2026. Em FIN-01 e nas issues que introduzem dependências, conferir o patch estável aplicado, licenças e requisitos do template ou da imagem usada. A compatibilidade definitiva depende de instalação limpa, bundle, autolinking, build e testes no ambiente alvo.

| Área | Proposta e motivo |
| --- | --- |
| Runtime e workspace | Node.js 24 LTS e PNPM 11 como ponto de partida, ambos disponíveis no host. Validar a resolução entre `apps/mobile` e pacotes compartilhados com o Metro e o Gradle. Usar configuração específica de resolução ou linker apenas se a prova de build exigir. [Ciclo do Node.js](https://nodejs.org/en/about/previous-releases) · [Compatibilidade do PNPM](https://pnpm.io/installation) · [Configuração do Metro](https://metrobundler.dev/docs/configuration) |
| Backend | NestJS 11 e TypeScript, REST `/v1` com Swagger/OpenAPI. Usar `ValidationPipe` e DTOs com `class-validator` e `class-transformer`. Os contratos de transporte podem ser compartilhados sem dependência das classes de domínio. [Releases do NestJS](https://github.com/nestjs/nest/releases) · [Validação do NestJS](https://docs.nestjs.com/techniques/validation) |
| Banco e migrations | Prisma Client com PostgreSQL e Prisma Migrate, conforme [ADR 006](../adr/0006-prisma.md). Revisar migrations SQL antes de aplicá-las. No núcleo, testar `BIGINT`, representação exata no contrato e locks/constraints reais. |
| Mobile | React Native CLI, série 0.89, projeto Android nativo e React/Gradle/Kotlin alinhados ao template escolhido. JDK 17 e Android SDK conforme o template validado. Introduzir React Navigation para fluxo entre telas e TanStack Query para cache em memória quando a UI consumir dados da API. Introduzir Zustand somente se surgir estado de cliente compartilhado que justifique a dependência. [Releases do React Native](https://reactnative.dev/releases/overview) · [Ambiente Android no React Native](https://reactnative.dev/docs/set-up-your-environment) |
| Sessão, entrega e HTTP Android | AppAuth Android em Kotlin com um gerenciador de sessão e uma bridge compatível com o template React Native. Usar OkHttp no cliente nativo de entrega e integrar qualquer troca de token ao mesmo gerenciador. Armazenamento cifrado no módulo Kotlin com chaves apoiadas pelo Keystore. Validar funcionamento e concorrência com WorkManager em FIN-06. [AppAuth Android](https://github.com/openid/AppAuth-Android) · [OkHttp](https://square.github.io/okhttp/) · [Tarefas persistentes no Android](https://developer.android.com/develop/background-work/background-tasks/persistent) |
| Infraestrutura e jobs | PostgreSQL 18 e Keycloak da série 26.8 como candidatos a FIN-03. A matriz oficial atual do Keycloak inclui PostgreSQL 18. NestJS Schedule dispara processamento com estado e coordenação em PostgreSQL. Caddy para HTTPS conforme ADR 001. [Política de versões do PostgreSQL](https://www.postgresql.org/support/versioning/) · [Versões do Keycloak](https://www.keycloak.org/downloads) · [Bancos testados e suportados pelo Keycloak](https://www.keycloak.org/server/db) |
| Qualidade e operação | Jest para domínio e casos de uso, Testcontainers para PostgreSQL e testes HTTP. JUnit e React Native Testing Library quando as respectivas camadas existirem, Maestro nos fluxos Android de ponta a ponta. GitHub Actions incremental. Logs estruturados sanitizados, health/readiness e histórico de sync conforme a implementação. |

## Riscos e decisões abertas

| Questão | Quando resolver |
| --- | --- |
| O Java padrão é 8 e o SDK Android não foi localizado no PATH nem no diretório padrão do host. | FIN-01 prepara ou localiza JDK/SDK compatíveis e valida o build. Teste em aparelho depende de dispositivo disponível. |
| Sessão Kotlin com refresh rotacionado, revogação e Worker após término do processo. | FIN-05 implementa a sessão. FIN-06 valida a opção A em aparelho antes da captura final. |
| Contratos, consentimento, atualização e faturas do Passport variam conforme conectores e plano efetivamente disponível. | FIN-02 verifica a documentação e registra resultados por banco. A janela e a frequência do prompt seguem como hipóteses antes da validação. [Documentação do Pluggy](https://docs.pluggy.ai/) |
| O prompt cita exemplos anonimizados nas issues de captura e exige dados sintéticos em artefatos compartilhados. | Aplicar a regra transversal de dados sintéticos. O titular valida comportamento com dados reais em seu ambiente privado e relata o resultado de forma sanitizada. |
| Precisão do transporte, competência para compras/parcelas, estornos e semântica do total mensal. | FIN-07 propõe Money e competência com exemplos. FIN-19 fecha critérios de cartões/faturas antes dos cálculos. |
| Proprietário/nome do repositório, Project existente ou novo e licença. | Para publicação, confirmar destino, permissões e visibilidade. Sugestões em revisão: repositório público `personal-finance`, quadro privado e MIT se aprovada. Essas definições podem seguir em paralelo ao planejamento local. |

## Ambiente verificado

| Verificação | Resultado |
| --- | --- |
| Inventário inicial com `Get-ChildItem -Force` e `rg --files --hidden` | Apenas o prompt mestre estava presente. |
| `git --version`, `git status --short --branch` e `git remote` | Git 2.55.0.windows.2 disponível. Na inspeção inicial o diretório estava sem repositório Git e sem remoto verificável. |
| `gh --version` e `gh auth status --hostname github.com` | Após o login do titular, GitHub CLI 2.108.0 localizado na instalação do Windows, fora do PATH desta sessão. Autenticação no GitHub.com verificada com saída 0. O escopo de Projects não apareceu na consulta. Acesso a um Project específico depende do destino. |
| `node --version`, `pnpm --version` | Node v24.24.0 e PNPM 11.25.0 disponíveis. |
| `java -version`, PATH e pasta padrão do SDK | Java 8 no PATH. `JAVA_HOME` e `JDK_HOME` ausentes. `adb`, `sdkmanager` e `javac` indisponíveis no PATH. Diretório Android SDK padrão ausente. |
| `docker --version`, `docker compose version` e `docker info --format '{{.ServerVersion}}'` | Cliente 29.5.3, Compose v5.1.4 e servidor 29.5.3 acessível. |

Testes e builds de produto começam nas respectivas issues. A FIN-00 entrega documentação de planejamento.

## Conectar o GitHub quando for usar o remoto

1. Confirmar o proprietário, o repositório e se já existe um GitHub Project para o produto. O planejamento local segue com os identificadores em aberto.
2. A instalação e o login já foram verificados. Se a sessão atual ainda não enxergar `gh` pelo nome, usar o executável instalado pelo caminho completo ou abrir um novo terminal. Para operar o quadro, verificar o acesso e, se necessário, conceder o escopo `project` com `gh auth refresh -s project`. [GitHub CLI Projects](https://cli.github.com/manual/gh_project)
3. Verificar o destino com `gh repo view OWNER/REPO` e verificar Projects existentes com `gh project list --owner OWNER`, substituindo os placeholders pelo destino aprovado. Antes de publicar, preparar exclusões e scanner, revisar histórico e arquivos e confirmar visibilidade. Issues e PRs públicos precisam usar apenas conteúdo sintético. [GitHub Projects](https://docs.github.com/en/issues/planning-and-tracking-with-projects)

## Como validar a FIN-00

1. Conferir o [backlog](../backlog.md) e as dependências que preservam o spike Android antes da captura final e a independência das contas em relação ao Inter no Pluggy.
2. Ler os [ADRs](../adr/README.md) e [diagramas](../architecture/c4.md). Confirmar limites da fila cifrada, sessão nativa compartilhada, propriedade dos dados, leitura do Pluggy e política de conciliação.
3. Conferir a escolha do Prisma e a autorização registrada no status. GitHub e licença podem ser decididos quando necessários. As verificações de setup, lint, typecheck e builds pertencem à fundação do monorepo.

**Issue autorizada** · FIN-01 · Fundação do monorepo e qualidade.
