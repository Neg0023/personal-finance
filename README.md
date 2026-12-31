# Personal Finance

App Android de uso pessoal para acompanhar receitas e despesas. O objetivo é combinar lançamentos manuais, notificações bancárias autorizadas, Open Finance em modo leitura e importação OFX. A conciliação associa fontes a uma mesma movimentação e encaminha dúvidas para revisão.

A fundação inclui uma API NestJS com verificação de processo e um app React Native com uma tela de exemplo. A despesa exibida na tela é fictícia.

## Arquitetura

| Diretório | Responsabilidade |
| --- | --- |
| `apps/api` | API NestJS em TypeScript |
| `apps/mobile` | React Native com projeto Android nativo em Kotlin |
| `packages/contracts` | Contratos da API e nome do app |

O roteiro inclui PostgreSQL com Prisma, Keycloak para login, captura nativa Android e integração Pluggy Passport no servidor. Veja os [diagramas C4](docs/architecture/c4.md), os [ADRs](docs/adr/README.md) e o [backlog](docs/backlog.md).

## Executar localmente

**Pré-requisitos JavaScript.** Git, Node.js 24 LTS a partir de 24.24.0 e PNPM 11.25.0. Docker Compose será usado a partir da infraestrutura local. A primeira versão da API usa apenas Node.js.

```sh
pnpm install --frozen-lockfile
pnpm dev:api
```

Abra [http://127.0.0.1:3000/v1/health](http://127.0.0.1:3000/v1/health). A resposta esperada é HTTP 200 com `{"status":"ok"}`. Para mudar a porta, copie `.env.example` para `.env` e ajuste `PORT`. Para executar o código já compilado, use `pnpm build` e `pnpm start:api`.

**Android.** Instale um JDK 17, o SDK Android e as ferramentas de plataforma. O projeto usa a plataforma Android 37.0, Build Tools 37.0.0, NDK 28.2.13676358, CMake 3.22.1 e Gradle Wrapper 9.4.1. Configure `JAVA_HOME` e `ANDROID_HOME` e inclua o diretório `platform-tools` no PATH. Para executar, use um emulador iniciado no Android Studio ou um aparelho com depuração USB habilitada. [Configuração oficial do ambiente React Native](https://reactnative.dev/docs/set-up-your-environment)

```sh
adb devices
pnpm start:metro
```

Em outro terminal, na raiz do repositório, execute o app.

```sh
pnpm android
```

A tela deve mostrar **Personal Finance**, **Dados de demonstração** e uma despesa fictícia de **R$ 129,90**. `pnpm build:android` compila o APK debug para `apps/mobile/android/app/build/outputs/apk/debug/app-debug.apk`. Mantenha o Metro em execução para abrir esse APK.

## Verificações

```sh
pnpm format:check
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

Os testes verificam a rota HTTP e a renderização da tela de demonstração. `pnpm build` compila a API e gera o bundle JavaScript Android. O build nativo usa o comando separado `pnpm build:android`.

O PNPM aplica um [patch do Metro](patches/metro-file-map@0.88.2.patch) para corrigir a detecção de links em arquivos no Windows. Revise a necessidade do patch ao atualizar o Metro.

Antes do primeiro commit, instale o [Gitleaks](https://github.com/gitleaks/gitleaks/releases) no PATH e ative os hooks locais.

```sh
git config core.hooksPath .githooks
pnpm secrets:scan
```

Os hooks verificam a área de staging no commit e o histórico no push. A CI roda verificações equivalentes com permissões de leitura. Use somente dados sintéticos em demonstrações, testes e artefatos públicos. Veja as [regras de trabalho e publicação](AGENTS.md).
