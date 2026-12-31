# FIN-01 · Fundação do monorepo e qualidade

**Status** · Done, aprovado explicitamente pelo titular após teste no aparelho  
**Branch local** · `feat/FIN-01-fundacao`  
**Validação** · 31/12/2026

## Entrega

- PNPM Workspaces e lockfile para API, mobile e contratos compartilhados. Node 24 LTS, PNPM 11.25.0, NestJS 11.2.16, React Native 0.89.1 e TypeScript 6.0.3.
- API local com `GET /v1/health`. App Android nativo básico com uma tela em pt-BR e uma despesa fictícia. O [README](../../README.md) descreve pré-requisitos e comandos.
- Lint, formatação, checagem de tipos, testes HTTP e de renderização, build da API, bundle Metro e workflow de CI para qualidade e Android.
- `.gitignore`, `.env.example` e hooks versionados do Gitleaks. Hooks habilitados no repositório local. A configuração dos hooks depende do binário no PATH.

A base resolve pacotes do workspace pelo Metro. No Windows, o crawler classificou alguns arquivos comuns como links simbólicos ao listar diretórios. O [patch versionado](../../patches/metro-file-map@0.88.2.patch) usa o tipo retornado pela chamada `lstat` que o crawler já fazia. Revise o patch quando mudar a versão do Metro. O [ADR 006](../adr/0006-prisma.md) registra Prisma para as etapas de persistência.

## Testes executados

| Verificação | Resultado |
| --- | --- |
| `pnpm install --frozen-lockfile` | Passou em clone local limpo, criado a partir de um snapshot temporário de verificação. |
| `pnpm format:check`, `pnpm lint` e `pnpm typecheck` | Passaram no clone limpo. |
| `pnpm test` | Dois testes passaram. A rota respondeu com HTTP 200 e a tela exibiu a despesa de demonstração. Os testes falharam por módulos ausentes antes da implementação. |
| `pnpm build` | API compilada e bundle Android gerado no workspace e no clone limpo. |
| `pnpm start:api` e requisição local | `GET /v1/health` retornou HTTP 200 com `{"status":"ok"}`. O processo de verificação foi encerrado. |
| React Native CLI `config` | Resolveu `com.personalfinance.app` e identificou a biblioteca nativa de safe area para autolinking. |
| `gradlew.bat --version` | Gradle 9.4.1 executou com Temurin JDK 17.0.21.1. O checksum do wrapper corresponde à publicação do Gradle. |
| `pnpm secrets:scan` e Gitleaks no histórico de verificação | Passaram. O hook pré-commit executou no snapshot e o scan do histórico cobriu os commits temporários. |
| `actionlint` | Workflow validado localmente. A execução hospedada depende de um destino GitHub. |
| Instalação do SDK Android | Concluída após autorização do titular. Plataforma 37.0, Build Tools 37.0.0, NDK 28.2.13676358, CMake 3.22.1 e Platform Tools verificados. O Gradle também instalou Build Tools 36.0.0 durante o build. |
| `pnpm build:android` | `BUILD SUCCESSFUL` no Windows com Gradle 9.4.1 e JDK 17. APK debug gerado em `apps/mobile/android/app/build/outputs/apk/debug/app-debug.apk`. |
| `apksigner verify --verbose` e `aapt2 dump badging` | Assinatura APK v2 válida. Identificador `com.personalfinance.app`, versão `0.0.1`, atividade inicial encontrada e quatro ABIs incluídas (`arm64-v8a`, `armeabi-v7a`, `x86` e `x86_64`). O APK está ignorado pelo Git. |
| Abertura da tela em Android | O titular abriu o app no próprio aparelho e confirmou que a despesa fictícia de R$ 129,90 apareceu. |

## Como validar

1. Rode `pnpm install --frozen-lockfile` e `pnpm dev:api`. Abra `http://127.0.0.1:3000/v1/health` e espere HTTP 200 com `{"status":"ok"}`.
2. Rode `pnpm test` e `pnpm build`. Espere dois testes aprovados e o bundle em `apps/mobile/dist/index.android.bundle`.
3. Em um novo PowerShell, rode `pnpm build:android` na raiz para reproduzir a geração do APK debug. No Windows desta validação, `JAVA_HOME`, `ANDROID_HOME` e o acesso ao ADB ficaram configurados no perfil do usuário.
4. Com um aparelho ou emulador ativo, rode `pnpm start:metro` e, em outro terminal, `pnpm android`. Espere a tela de demonstração com a despesa fictícia de R$ 129,90.

## GitHub e próxima issue

O teste de clone usou um repositório local temporário. O titular aprovou a FIN-01 e autorizou o início da FIN-02. A publicação inicial do repositório e a configuração do quadro dependem da confirmação do destino.
