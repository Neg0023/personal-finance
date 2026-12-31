# Prompt mestre para o Codex — Aplicativo pessoal de finanças

**Nome provisório:** Personal Finance  
**Idioma da aplicação e da documentação:** português do Brasil (código, nomes de classes, tabelas e endpoints em inglês).  
**Público do aplicativo:** inicialmente um único usuário, titular das contas, em Android.  
**Visibilidade do código:** repositório público no GitHub, como portfólio e demonstração de desenvolvimento pessoal, sem dados financeiros ou configurações reais de produção.  
**Modo de desenvolvimento:** incremental, orientado a issues, com TDD e aprovação humana.

---

## 1. Seu papel e sua primeira tarefa

Atue como desenvolvedor sênior full stack/mobile e arquiteto de software. Implemente este produto em colaboração comigo. Priorize correção financeira, segurança, legibilidade, testes automatizados e simplicidade operacional. Explique decisões e trade-offs sem complicar o MVP.

**Não implemente toda a aplicação de uma vez.** Neste primeiro turno, execute apenas a etapa FIN-00 (planejamento), abaixo. Inspecione o repositório, se houver, e as ferramentas disponíveis. Identifique dúvidas realmente impeditivas, registre os acordos deste documento, apresente o plano e aguarde minha aprovação explícita antes da próxima issue.

Se o GitHub ainda não estiver configurado, explique o que devo fazer. Não invente repositório, conta, domínio, credenciais ou permissões. Não crie recursos remotos sem confirmar o destino e a autorização. Se não houver acesso ao GitHub, use o backlog local como alternativa temporária, sem fingir que o quadro foi atualizado.

Revise versões estáveis e compatíveis das ferramentas antes de fixá-las; consulte documentação oficial. Não modifique decisões arquiteturais aprovadas sem propor um ADR (Architecture Decision Record) e aguardar aprovação.

## 2. Objetivo do produto

Construir um aplicativo mobile Android para controle de finanças pessoais que reduza o trabalho de lançar despesas manualmente.

Fontes de informação:
- Notificações de compras e movimentações recebidas dos aplicativos Nubank, Itaú e Banco Inter.
- Open Finance por meio do Pluggy Passport, no plano pessoal, apenas leitura.
- Lançamentos manuais.
- Importação de extratos OFX, como contingência para bancos não conectados; avaliar CSV separadamente, conforme formatos reais.

As fontes devem coexistir sem duplicar movimentações. A notificação permite um lançamento provisório e a informação bancária importada permite confirmação/conciliação e complementação. O problema de autorização do Banco Inter no Pluggy não pode bloquear o restante do MVP: manter conta e captura de notificações independentes da conexão Open Finance.

### Funcionalidades a entregar no MVP

1. Login/logout via Keycloak; sessão e autorização seguras.
2. Cadastro e consulta de instituições, contas, cartões e categorias.
3. Registro manual, edição controlada e consulta de receitas, despesas e transferências.
4. Captura de notificações Android com autorização explícita, processamento em segundo plano e parsers para os três bancos.
5. Conexões Pluggy configuradas por itemId; sincronização de contas, cartões, transações e faturas quando suportadas.
6. Importação OFX com pré-visualização e deduplicação.
7. Idempotência, conciliação entre fontes e revisão manual de correspondências ambíguas; categorização por regras.
8. Gestão básica de cartões, faturas, parcelas, estornos e pagamentos de fatura, sem dupla contagem.
9. Dashboard mensal (receitas, despesas, resultado, despesas por categoria); extrato com filtros e identificação da origem/status; orçamento mensal simples por categoria.
10. Tela de configurações da integração, estado da sincronização e permissão de notificações; gestão básica de captura/erros e registros pendentes.
11. Testes, documentação, backup/restore, configuração e implantação segura.

### Fora do MVP

iOS, versão web, multiusuário como produto comercial, banco financeiro offline no aparelho, sincronização bidirecional, compartilhamento familiar, pagamentos iniciados por API, investimentos/financiamentos avançados, IA, notificação por e-mail, OCR, previsão sofisticada, metas e assinaturas recorrentes avançadas, microsserviços, brokers externos, Kubernetes, Event Sourcing e CQRS completo. Não usar scraping de aplicativos bancários, APIs internas ou senhas bancárias.

## 3. Decisões arquiteturais aprovadas

- Backend NestJS + TypeScript: monólito modular, Clean Architecture, DDD tático pragmático e Ports and Adapters.
- PostgreSQL como única fonte de verdade dos dados financeiros. Não utilizar SQLite gerenciado pela aplicação, Room como banco financeiro ou replicação local. A persistência interna do WorkManager é aceitável, pois não constitui base financeira local.
- Mobile React Native + TypeScript, Android primeiro, MVVM via custom hooks e organização feature-first. Integração nativa em Kotlin. Escolher abordagem React Native com suporte a código nativo personalizado (não depender do Expo Go).
- Online First com resiliência: cache de consultas em memória; sem prometer funcionamento financeiro offline. A captura já realizada deve sobreviver ao encerramento do processo e falhas transitórias.
- Keycloak como Identity Provider desde a fundação: OIDC Authorization Code + PKCE S256, cliente público mobile, JWT validado no backend. Opção A para o processamento em segundo plano: usar refresh token da sessão; não implementar credencial de dispositivo separada neste MVP.
- Pluggy Passport com acesso somente leitura: credenciais no servidor, conectores substituíveis por interfaces. Nunca implementar iniciação de pagamento.
- Monorepo PNPM Workspaces (verificar compatibilidade do React Native/Metro/Gradle com a configuração escolhida).
- Infraestrutura local e produção: Docker Compose, Caddy para HTTPS/proxy reverso, NestJS, PostgreSQL e Keycloak. Uma instância PostgreSQL com dois bancos e roles separados, finance_db e keycloak_db. Migrations para o domínio financeiro; não usar o schema do Keycloak diretamente.
- VPS de referência: 2 vCPUs, 4 GB RAM, 40 GB disco; medir uso e confirmar disponibilidade real antes de implantar. Não pressupor que capacidade é garantida.
- Não expor PostgreSQL à internet. Não expor portas administrativas ou painéis do Keycloak desnecessariamente. Separar configuração dev/test/prod e usuários/realms.

### Stack sugerida para decisões pendentes (propor e confirmar em FIN-00)

| Área | Opção preferencial |
|---|---|
| ORM backend | Prisma ou Drizzle; proponha um único, com justificativa e migrations |
| Mobile | React Native, React Navigation, TanStack Query; Zustand somente se necessário |
| OIDC mobile | AppAuth nativo/React Native App Auth; escolher integração que permita um único gerenciador de sessão nativo |
| HTTP nativo | Cliente Kotlin compatível com AppAuth e WorkManager |
| Armazenamento de tokens | Android Keystore + armazenamento criptografado encapsulado no módulo nativo |
| API | REST versionada, OpenAPI/Swagger, DTOs validados; Zod ou alternativa coerente |
| Agendamento backend | NestJS Schedule, estado durável e locks PostgreSQL |
| Testes | Jest (domínio/casos de uso), Testcontainers (Postgres), testes HTTP, JUnit Android, React Native Testing Library e Maestro (E2E) |
| CI | GitHub Actions, lint, typecheck, testes e build incremental |
| Observabilidade | Logs estruturados sanitizados, health/readiness, métricas mínimas e histórico de sincronização |

Não instale bibliotecas por hábito; justifique a necessidade e confirme versões, licenças e compatibilidades. Evite transformar cada pasta em um microframework.

### Organização inicial sugerida

```text
personal-finance/
  apps/
    api/
      src/
        modules/
          auth/
          accounts/
          transactions/
          credit-cards/
          categories/
          budgets/
          integrations/
          notifications/
          reconciliation/
          reports/
        shared/
    mobile/
      android/
      src/
        features/
        navigation/
        services/
        shared/
  packages/
    contracts/
  infrastructure/
    compose/
    caddy/
    keycloak/
  docs/
    adr/
    architecture/
    backlog.md
    validation/
  .github/
    workflows/
    ISSUE_TEMPLATE/
  AGENTS.md
  README.md
  pnpm-workspace.yaml
```

Cada módulo de domínio pode conter domain, application, infrastructure e presentation/interfaces quando houver necessidade. Domínio não importa NestJS, ORM, Pluggy ou React Native. Controllers e jobs chamam casos de uso. Dependências externas implementam portas do núcleo; mappers compõem a Anti-Corruption Layer. Usar DI, Repository, Adapter e Strategy onde houver valor; não criar abstrações vazias. Compartilhar contratos, não entidades persistentes nem segredos, entre apps.

## 4. Regras de autenticação, autorização e segurança

### Keycloak e NestJS

- Realm finance; client finance-mobile público (sem client secret), standard flow ON, PKCE S256 obrigatório, implicit flow e direct access grants OFF. Redirect URI exata; preferir Android App Links HTTPS verificados na produção, quando viável. Não usar WebView embutida para login.
- Client/recurso finance-api como audiência explícita. Configurar audience mapper e roles de forma verificável. Não aceitar ID token como access token, tokens de issuer/audience incorretos, expirados ou com algoritmo inesperado.
- NestJS valida assinatura por JWKS, issuer, audience, exp/nbf e demais requisitos aplicáveis. Cache das chaves com suporte a rotação. Não depender de consulta ao IdP para toda requisição.
- Roles USER e ADMIN para finalidade técnica; ADMIN não implica acesso irrestrito às finanças. Checar propriedade de todo recurso financeiro, inclusive em consultas e jobs. Dados de outro usuário não podem ser acessados por troca de UUID.
- Entidade local User com UUID e vínculo único (issuer, sub). Provisionamento controlado; cadastro público desligado; nunca identificar proprietário pelo campo userId fornecido pelo cliente. Não armazenar senha do Keycloak no app/API.
- Habilitar MFA/TOTP para produção; definir tempos de sessão, refresh e rotação adequados, sem emitir tokens intermináveis. Logout limpa sessão local e encerra/revoga a sessão do IdP conforme protocolo; documentar efeitos sobre access tokens ainda válidos.

### Opção A — autenticação do serviço nativo

- Implementar um único SessionManager/AuthRepository nativo em Kotlin, compartilhado pelo Worker e React Native (via bridge); evitar dois armazenamentos ou dois fluxos concorrentes de refresh. O React Native não precisa obter o refresh token bruto; não guardar tokens em AsyncStorage, Redux, logs, WorkManager Data ou preferências sem proteção.
- Persistir tokens e metadados de sessão em armazenamento cifrado com chaves protegidas pelo Android Keystore. Projetar de forma que o Worker autorizado possa acessar a sessão em segundo plano sem exigir prompt biométrico a cada renovação. Biometria local pode proteger a interface, mas não substituir autenticação do servidor.
- Ao enviar: verificar assinatura/expiração apenas do lado servidor; no cliente, verificar validade temporal para decidir refresh. Usar lock/single-flight para evitar refresh simultâneo, armazenar novo refresh token de forma atômica quando houver rotação; após 401, renovar e tentar uma única vez. Distinguir 403 de 401.
- Sessão expirada/revogada/invalid_grant: interromper envio autenticado, preservar pendências cifradas vinculadas ao usuário, marcar necessidade de novo login e retomar após autenticação do mesmo titular. Não reenviar dados de A com token de B. Logout deve cancelar jobs autenticados, limpar tokens, desativar a captura associada e definir fluxo explícito para excluir ou preservar pendências cifradas do mesmo usuário. Não reativar silenciosamente. Não usar credencial da service account no APK.
- Testar app em primeiro plano, interface fechada, processo morto, acess token expirado, refresh concorrente/rotacionado, sessão revogada, troca de usuário, reinício do aparelho e falhas temporárias. Explicar limitações de force-stop, restrições do fabricante, entrega de notificações e atraso do WorkManager. Não prometer entrega em tempo real.
- Credenciais de dispositivo com escopo próprio são evolução futura, não alternativa a ser implementada agora.

### Segurança transversal

- Repositório público no GitHub, destinado ao portfólio. O código e a documentação técnica podem ser públicos; a instância em produção, a conta do usuário e seus dados permanecem privados e protegidos. A visibilidade do GitHub Project será decidida separadamente (privado por padrão até aprovação explícita para torná-lo público).
- Proibir credenciais, tokens, CPFs, IDs reais de conexões e contas, chaves privadas, senhas, dados de cartão, valores financeiros reais, extratos, notificações reais, URLs/IPs privados ou detalhes sensíveis da infraestrutura em Git (incluindo histórico), GitHub Issues/PRs/Projects, logs de CI, screenshots, fixtures, dumps, artefatos e releases. Não solicitar dados financeiros reais ao Codex. Demonstrações e testes publicados devem usar exclusivamente dados sintéticos; não pressupor que anonimização parcial de dados reais seja suficiente.
- Criar .gitignore e arquivos .env.example com placeholders antes do primeiro commit; excluir ambientes Postman preenchidos, arquivos de configuração locais, certificados/chaves, realm exportado com segredos, keystore de assinatura, backups e arquivos de dados. Provisionar ambiente de demonstração independente com contas fictícias e provedor mockado; nunca fornecer usuário/senha ou acesso ao ambiente financeiro real.
- Configurar verificação de segredos antes do commit/push e na CI (por exemplo, Gitleaks; habilitar recursos nativos de detecção quando disponíveis). Revisar histórico, arquivos rastreados e artefatos antes da primeira publicação. .gitignore não remove segredos já versionados: se houver exposição, interromper publicação e orientar revogação/rotação e remediação do histórico. Não declarar que a remoção posterior elimina cópias externas.
- GitHub Actions com menor privilégio, sem segredos de produção em workflows de PRs não confiáveis; CI de contribuições usa mocks/dados sintéticos. Não executar código de terceiros com credenciais sensíveis, nem automatizar deploy de PR externo. Documentar canal privado para reportar vulnerabilidades; não publicar detalhes exploráveis de uma instância em produção.
- Segredos no servidor fora do Git, configuração por variáveis/arquivos com permissões apropriadas. .env.example só com placeholders; rotação e procedimentos de revogação documentados. TLS válido em produção, validação de certificado, sem bypass. Rate limiting moderado, validação de entradas, limites de tamanho e proteção contra abuso.
- Princípio do menor privilégio, contas de banco independentes, admin do Keycloak separado, controles de acesso, backups cifrados fora da VPS e restauração testada.
- Não enviar dados a analytics de terceiros. Autorização de captura explícita e reversível; política de minimização e retenção de origens de dados. Evitar armazenar payload bancário bruto além do necessário.

## 5. Captura de notificações Android

1. Solicitar acesso a notificações nas configurações oficiais do Android com explicação clara e opção de revogação; não pedir Accessibility, SMS ou credenciais bancárias.
2. Kotlin NotificationListenerService filtra estritamente packages autorizados, confirmados em aparelhos/artefatos oficiais. Filtrar códigos OTP, alertas de login, senhas, notificações pessoais e qualquer mensagem não financeira *antes* de persistir ou transmitir; permitir só tipos identificáveis relevantes. Não registrar o conteúdo de mensagens descartadas, nem capturar tudo para investigar.
3. Produzir evento mínimo: eventId estável, identidade do dispositivo/usuário derivada da sessão (não confiar em userId arbitrário), packageName, identificador técnico da notificação, campos sanitizados relevantes e receivedAt. Usar timestamp da postagem quando disponível, sem confundir com data real de compra.
4. Persistir pendência local durável apenas para entrega, sem banco financeiro no aparelho. WorkManager é o orquestrador; não tratar Data como banco de dados. Para conteúdo sensível, usar payload mínimo cifrado em arquivo privado com chave protegida pelo Keystore, enfileirar apenas referência/ID não sensível e recuperar pendências órfãs após falhas. Se for escolhido outro mecanismo equivalente, justificar. Limitar tamanho e retenção, limpar depois de ACK durável; nunca pôr texto financeiro em Data em claro. Tratar janela entre persistência e enqueue.
5. Worker Kotlin com requisito de rede, retentativas e backoff para timeout, 429 e 5xx; não repetir indefinidamente erros permanentes; distinguir falha de autenticação. Não depender do JS runtime ativo.
6. POST /v1/notifications (rota proposta) no NestJS autoriza o titular; impõe constraint única (user_id, event_id). Retorna sucesso após persistência durável da inbox, inclusive para reenvio idempotente. Processamento/reprocessamento posterior tem estados definidos e não duplica lançamentos.
7. Strategy de parsers no backend (Nubank, Itaú, Inter), registrados por instituição/tipo com exemplos sintéticos. Gerar TransactionCandidate; texto desconhecido, dado faltante, compra recusada, alerta de limite, teste etc. não viram despesa confirmada. Usar fila persistente do Postgres para processamento, com transação/locks e status, sem broker externo.
8. Testar recebimento repetido e atualização da mesma notificação, duas compras legítimas iguais, worker reiniciado, servidor desligado, ACK perdido e retry. Diferenciar idempotência de transporte, deduplicação de evento e conciliação entre fontes.

## 6. Open Finance — Pluggy Passport

- Apenas dados próprios e contas reais autorizadas pelo titular. A integração não deve esperar que todos os bancos estejam conectados antes de funcionar.
- Em FIN-02, validar documentação e prova de conceito com respostas reais verificadas pelo usuário, sem compartilhar credenciais/payload real. Consultar autenticação, item, contas, transações, faturas e investimentos somente se necessários. Verificar status, paginação, sinais dos valores por tipo de conta, datas, moeda, limites, histórico disponível, consentimento e atualização observada por banco. Resultado do Inter pode ser bloqueado sem impedir outras issues.
- Endpoints iniciais a confirmar na documentação do plano pessoal: POST /auth; GET /items/:id; GET /accounts?itemId=...; GET /transactions?accountId=... (com paginação e filtros). Confirmar endpoints e campos de faturas/cartões na documentação atual. Não inferir contratos a partir de exemplos fictícios nem assumir que a collection antiga é perfeita.
- Configurar itemIds manualmente a partir do Passport, vinculados ao titular; descobrir accountIds via API. Não depender de GET /v2/items nem PATCH /items/:id, pois podem estar restritos. Não exigir webhook/refresh manual no Passport sem confirmação.
- Separar atualização banco -> Pluggy da leitura Pluggy -> aplicação. Premissa inicial a validar: atualização bancária em torno de 24h. Configuração sugerida: consultar dados da Pluggy a cada 6h, configurável; sincronização manual no app significa buscar dados atuais já disponíveis na Pluggy, não forçar atualização bancária. Exibir última sincronização da API e, quando disponível, última atualização bancária distinta.
- Implementar adapter FinancialDataProvider com DTOs externos e mappers separados; DTO da Pluggy não deve vazar no domínio. Parsers de notificações e importadores de arquivos têm contratos próprios; não forçar interface comum gigante.
- Sincronização incremental com janela sobreposta e cursor/checkpoint, paginação completa, UPSERT/constraints idempotentes, backoff e limites efetivamente observados. Atualizações e estornos devem ser reconciliados; não apagar histórico por ausência temporária na resposta. Isolar falha por conexão, impedir jobs concorrentes da mesma conexão (lock PostgreSQL), registrar histórico/status sanitizados. Não consultar a API quando somente exibindo dashboard.
- Armazenar credenciais e tokens Pluggy exclusivamente no servidor, sem logs e sem APK; configurar consentimento, desconexão/revogação e política de exclusão de dados.
- Escrever fixtures sintéticas, testes de contrato com serviços mockados e documentação de diagnóstico. Teste real deve ser manual e autorizado; nunca disparar chamadas externas em CI.

## 7. Modelagem e invariantes do domínio

Não fechar o schema completo antes de testar o modelo conceitual e propor ADR. Começar por entidades essenciais, expandir por issue.

| Conceito | Responsabilidade |
|---|---|
| User | vínculo de identidade OIDC, dono dos recursos |
| Institution / BankConnection | instituições e conexões externas (provider, itemId, status) |
| Account / CreditCard | contas e cartões, relações e identificadores externos |
| Transaction | movimentação consolidada, valor, direção/tipo, conta, data de ocorrência/competência, categoria, estado |
| TransactionSource | evidência de origem (provider, identificadores, eventos/arquivo, associação à transação) |
| NotificationInbox | evento durável idempotente, estado de processamento |
| ReconciliationRecord | correspondências, decisões, reversões/correções |
| CreditCardInvoice / InstallmentPlan | faturas e parcelas/compromissos |
| Category / CategorizationRule | categoria e regras/ajustes manuais |
| Budget | limite por categoria e período |
| SyncJob / SyncHistory | execução durável/status/checkpoints |

- BRL como moeda inicial; dinheiro em unidades mínimas inteiras (centavos), preferir BIGINT no PostgreSQL e conversão sem perda no contrato/API; validar limites/overflow. Evitar float e arredondamentos implícitos. Money como value object. Timestamp com timezone e datas civis/competência separadas quando necessário; UI pt-BR, fuso America/Sao_Paulo e ISO no transporte; validar mês/ano.
- Definir modelo de receitas, despesas, transferências, estornos, compras cartão e faturas com exemplos antes de schema. Estabelecer de maneira explícita o critério de competência do cartão: contar compras/parcelas na competência definida, não contar o pagamento de fatura novamente. Pagamentos de fatura e transferências entre próprias contas não são despesa de consumo; estorno vinculado ao original reduz gasto conforme política. Diferenciar resultado mensal (receitas - despesas) de saldo bancário efetivo; não somar saldo de cartão como patrimônio.
- Compras parceladas: só gerar plano/parcelas quando houver dados suficientes; não presumir que valor de parcela é valor total; não duplicar parcelas projetadas e importadas. Situação incerta deve poder ser revisada pelo usuário.
- Pipeline: entrada -> normalização -> validação -> idempotência da fonte -> conciliação -> classificação -> persistência atômica -> eventos locais opcionais. Origem manual pode criar transação sem evidência externa.
- Status propostos: PENDING, CONFIRMED, NEEDS_REVIEW, REVERSED (avaliar estados separados para conciliação e processamento). Notificação válida cria lançamento provisório; confirmação por fonte bancária associa evidências a uma única transação. Sem Pluggy, revisar e confirmar manualmente.
- Unicidade de origem no banco (usuário + provedor + conta externa + ID, onde existir). Nunca deduplicar automaticamente só por valor/data; conciliação exige conta/cartão ou vínculo explícito, moeda, direção, valor, janela temporal e identificação do estabelecimento quando disponível. Tratar caso de compras iguais; só auto-conciliar correspondência inequívoca; ambíguas vão para revisão. Sem apagar evidência nem sobrescrever categoria/descrição customizada pelo usuário. Permitir desfazer conciliação, auditar decisões e preservar integridade.
- Categorização por regras determinísticas e preferências do usuário. Respeitar classificação manual e prioridade das regras.
- Escopo por proprietário em todas as entidades/consultas. Constraints, índices e transações PostgreSQL para invariantes; use JSONB seletivo apenas para metadados minimizados necessários, não jogar o payload externo inteiro no banco.
- Evitar agregados enormes; Account não carrega todas as transações. Eventos locais opcionais somente após commit; operações críticas são transacionais ou têm job durável. Não implementar event sourcing.

## 8. GitHub Projects e processo de trabalho

Preferência: GitHub Issues + GitHub Projects (quadro Kanban) e Pull Requests; integrar pelo gh CLI ou conector GitHub com permissões apropriadas.

- Verificar git status, remote, gh --version, gh auth status e acesso ao projeto. Não pedir token em texto. Se precisar, orientar login interativo e consentimento: gh auth login; gh auth refresh -s project (quando aplicável).
- Confirmar proprietário e repositório público antes de criar recursos; propor nome personal-finance se vazio. Se já existir repositório privado, não mudar sua visibilidade sem aprovação específica e revisão prévia de arquivos e histórico. Reutilizar projeto existente; só criar um após confirmação. Separar visibilidade do quadro da do repositório: as issues e PRs do repositório público são públicos, mesmo se o quadro for privado. Nunca criar issues com informações financeiras ou operacionais reais. Não criar issues duplicadas: chave FIN-XX no título ou corpo. Descobrir IDs reais e status disponíveis, não inventar.
- README para portfólio: apresentar problema, funcionalidades, arquitetura (C4), decisões, stack, execução local com dados fictícios, testes e roadmap. Propor licença (MIT como opção inicial, sem adicioná-la até aprovação), CONTRIBUTING.md e SECURITY.md proporcionais ao projeto. Não divulgar credenciais, ambiente de produção, contas reais, nem abrir cadastro público no aplicativo apenas porque o código é aberto.
- Quadro: Backlog, Ready, In Progress, Em validação, Blocked, Done. Campos: Phase, Priority, depende de; milestones por fase se suportado. Limitar WIP a uma issue. Não criar estimativas fictícias.
- Cada issue contém objetivo, fora do escopo, dependências, tarefas, critérios de aceite verificáveis, testes, validação manual, riscos e evidências. Vincular PR/commits com referência à issue.
- Ao concluir etapa, mover para Em validação, comentar resumo e resultados em português, abrir PR para revisão se autorizado, sem merge automático. Se a CI falhar ou houver teste manual pendente, marcar condição real. Somente após minha aprovação explícita (ou indicação inequívoca de que aprovei o PR e seus critérios) concluir issue, status Done e propor a próxima. Evitar auto-close antes de minha aprovação; usar "Refs #N" antes, não "Closes #N" em PR que ainda pode ser integrado sem aceite.
- Não misturar funcionalidades de outras issues. Se identificar problema de arquitetura, escrever ADR/proposta ou nova issue e aguardar. Não fazer deploy, alterar produção, executar migration destrutiva, criar contas no banco ou comprar serviços sem autorização específica.
- Se não houver autorização/ferramentas para operação remota, manter docs/backlog.md atualizado e mostrar comandos manuais. Criar registro local durável de validações e próximos passos para que o próximo turno do Codex retome o trabalho.

### Ciclo obrigatório de cada issue

1. Ler AGENTS.md, ADRs, backlog e issue; conferir estado e dependências da branch/base.
2. Apresentar plano curto, arquivos prováveis e critérios de aceite. Se há decisão arquitetural nova ou operação sensível, aguardar aprovação.
3. Criar branch específica (ex.: feat/FIN-05-android-auth), sem perder alterações do usuário. Escrever teste que falha quando aplicável (Red), implementar o mínimo (Green), refatorar (Refactor).
4. Executar lint, format/check, typecheck, testes relevantes e build quando possível. Adicionar testes de regressão. Nunca marcar como executado teste não executado. Reportar bloqueios/limitações reais.
5. Atualizar README/documentação, migration reversível ou plano de rollback, OpenAPI e issue conforme necessário.
6. Apresentar um relatório: o que mudou; arquivos; testes/comandos e resultado; passos exatos para eu validar (incluindo ambiente/dispositivo); resultados esperados; riscos/pendências; link do PR/issue quando disponível.
7. **Parar e aguardar minha aprovação.** Não iniciar próxima issue nem fazer merge/deploy por conta própria. Se eu rejeitar, corrigir a mesma issue e repetir a validação.

### Definition of Done

Critérios satisfeitos, testes relevantes aprovados, build/lint/typecheck verificados (ou bloqueios explicitamente registrados), sem segredos nem dados reais nos artefatos públicos, verificação de publicação segura, sem regressões conhecidas ocultadas, documentação e migrations coerentes, validação manual concluída quando exigida, revisão/aprovação humana e quadro atualizado. Uma issue técnica pode ser implementada antes da validação real, mas permanece Em validação/Blocked; não fabricar evidência.

## 9. Backlog inicial — uma issue por fatia

As dependências são a ordem sugerida, e podem ser ajustadas após FIN-00. Não agrupar todas as issues em uma entrega. Se uma issue ficar grande, divida em subtarefas com critérios próprios, sem alterar o escopo silenciosamente.

### Fase 0 — planejamento e redução de riscos

**FIN-00 | Planejamento e organização (P0, somente esta no primeiro turno)**  
- Inspecionar existente, confirmar repo/projeto, stack pendente e escopo.
- Criar/propor docs/backlog.md, AGENTS.md com regras de trabalho e ADRs iniciais (online first, monólito, DB, OIDC, fontes); diagrama C4 simples e critérios gerais.
- Propor/adicionar issues ao quadro somente após confirmar destino e permissão; sem código de funcionalidades.
- Aceite: eu consigo ver backlog, ordem, decisões, dúvidas, política de publicação do repositório e modo de aprovação; nenhum recurso remoto não autorizado ou código de produto criado.

**FIN-01 | Fundação do monorepo e qualidade (P0; FIN-00)**  
- Apps NestJS e React Native mínimos, workspace, configuração compatível, ambiente dev/test, lint/typecheck, scripts, fixtures, CI inicial.
- Aceite: clone limpo instala dependências, inicia API health e app Android de demonstração; testes básicos/build executáveis; README de portfólio com pré-requisitos (Node/PNPM/JDK/Android SDK, Docker), execução com dados fictícios, .gitignore e .env.example, verificação de segredos e CI sem credenciais reais. Se não houver emulador, registrar teste manual pendente.

**FIN-02 | Spike Pluggy Passport (P0; FIN-00; pode ser teste manual independente de FIN-01)**  
- Validar contratos, contas/cartões, paginação, transações, faturas, consentimento, atualização e limites por banco. Usar collection Postman existente se disponibilizada; corrigir contratos com documentação, nunca importar ambiente preenchido com segredos.
- Aceite: tabela por banco com suportado/não suportado/não verificado, endpoints, evidências sanitizadas e frequência observada ou pendente; hipótese de 24h verificada documentalmente e teste prático planejado; Inter bloqueado registrado sem bloquear outros bancos. Nenhuma credencial no repo.

### Fase 1 — autenticação e infraestrutura

**FIN-03 | PostgreSQL + Keycloak local (P0; FIN-01)**  
- Compose dev, bancos e roles separados, volume, healthchecks, realm importável sem segredos, client mobile PKCE e audience/roles. API health/readiness, teste de migrations/bootstrap.
- Aceite: serviços iniciam e reiniciam, bancos separados não acessíveis mutuamente por credenciais da aplicação, realm/client criados, login de teste com usuário sintético, configuração dev distinta de produção.

**FIN-04 | Backend: JWT, autorização e usuário financeiro (P0; FIN-03)**  
- Guard JWT/JWKS, controle por owner, provisionamento (issuer, sub), roles, endpoint /v1/me, testes de integração.
- Aceite: access token válido aceito, ausente/expirado/issuer ou audience errados rejeitados, ID token rejeitado, cross-user negado, usuários locais corretamente mapeados. Documentar obtenção de token de teste sem senha no repositório.

**FIN-05 | Mobile: login/logout OIDC e sessão nativa (P0; FIN-04)**  
- AppAuth, redirect URI, SessionManager nativo seguro, bridge para UI, navegação autenticada, token renovado e logout; definir MFA e configuração de sessão.
- Aceite: em Android real/emulador login abre navegador externo, retorna ao app, /me autenticado, restart restaura sessão quando válida, logout bloqueia acesso, token não aparece em logs/AsyncStorage; teste de troca de usuário.

**FIN-06 | Spike WorkManager + refresh em segundo plano (P0; FIN-05)**  
- Worker com endpoint de teste inofensivo em dev (descartar/remover ao concluir), sessão compartilhada e retentativas; pendência cifrada, tratamento de revogação e concorrência de refresh.
- Aceite em Android: envio com interface fechada e processo morto dentro das condições suportadas, acesso expirado renovado sem abrir UI, refresh concorrente seguro, servidor temporariamente inacessível recupera, sessão revogada aguarda login, não há envio cross-user/segredo exposto; documentar limites de force-stop/reboot e fabricante. Validar fisicamente antes de construir captura final. Se impossível, documentar bloqueio e pedir decisão; não mudar para opção B por conta própria.

### Fase 2 — núcleo financeiro e interface básica

**FIN-07 | Modelo financeiro e primeiras migrations (P0; FIN-04)**  
- Modelar Money, conta, instituição, categoria, transação e origem mínimas; definir política de competência e tipos; constraints, migrations e repositórios. Testes de precisão, integridade e proprietário.
- Aceite: schema versionado, testes unitários e integração Postgres; representação monetária exata, datas coerentes, isolamento de recursos; ADR com exemplos de transferência/fatura/estorno.

**FIN-08 | API: contas e categorias (P0; FIN-07)**  
- CRUD necessário de instituições, contas e categorias; impedir exclusão que corrompa histórico; contratos OpenAPI.
- Aceite: criar/editar/listar/arquivar os próprios dados, validações e erros coerentes, recursos de outro usuário inacessíveis.

**FIN-09 | API: transações manuais e consulta (P0; FIN-08)**  
- Lançamentos de receita/despesa/transferência, status, origem, filtro/paginação e correção de registros; idempotência quando apropriada.
- Aceite: testes de domínio e API, transferências entre contas próprias não viram despesas, consultas por período e dono, não duplicar requisição repetida quando chave idempotente fornecida.

**FIN-10 | Mobile: contas, categorias e lançamentos (P0; FIN-05, FIN-08, FIN-09)**  
- Navegação, formulários/listas, extrato, validação, estados vazio/carregando/erro, TanStack Query e UI pt-BR. Cache limpo ao trocar usuário.
- Aceite: cadastrar conta/categoria, registrar e consultar despesa/receita manual e transferência pelo app; sem SQLite financeiro; testes de componentes e demonstração Android.

### Fase 3 — captura e ingestão automática

**FIN-11 | Inbox durável e API de ingestão de notificações (P0; FIN-07, FIN-06)**  
- Endpoint protegido, ownership, validação/minimização, unicidade user/eventId, ACK após commit, job de processamento durável, estados e reprocessamento.
- Aceite: duplicata retorna sucesso sem duplicar evento; crash/retry não perde entrada confirmada; payload indevido rejeitado; testes concorrentes, transacionais e de autorização.

**FIN-12 | Android: captura real e entrega (P0; FIN-06, FIN-11)**  
- NotificationListenerService, tela de acesso/revogação, allowlist, filtro local estrito, fila cifrada de entrega e WorkManager integrado ao SessionManager.
- Aceite no aparelho: captar notificações financeiras autorizadas dos bancos disponíveis, descartar OTP/alertas e outros apps, entregar após volta do servidor, sobreviver ao ciclo de vida suportado. Se tipos reais forem desconhecidos, validar manualmente com exemplos anonimizados, sem guardar texto bruto em logs. Não afirmar que force-stop está coberto.

**FIN-13 | Backend: parsers e criação provisória (P0; FIN-11, FIN-09)**  
- Strategy por banco/tipo, fixtures sintéticas e anonimizadas, mapeamento conta/cartão, criação PENDING, revisão para desconhecidos, gerenciamento de estados.
- Aceite: testes representativos para Nubank/Itaú/Inter, compras recusadas não viram despesas, mesma notificação não duplica, duas compras legítimas iguais continuam distintas quando identificáveis; formato desconhecido é descartado ou revisado de forma segura.

### Fase 4 — Open Finance, conciliação e contingência

**FIN-14 | Pluggy adapter e conexões (P0; FIN-02, FIN-08)**  
- Auth segura no servidor, itemIds manuais, mapper/port, discovery de contas/cartões e status, vinculação sem duplicar contas manuais.
- Aceite: contrato testado com mocks, um banco conectado pelo titular em validação manual quando disponível, conta sem conexão funciona, segredo não chega ao mobile, Inter indisponível não afeta outras conexões.

**FIN-15 | Importação incremental e jobs (P0; FIN-14, FIN-09)**  
- Consultar transações paginadas, janela sobreposta, checkpoint, chaves idempotentes, normalização (sinal/valores/datas), jobs duráveis por conexão, histórico e sync manual de leitura.
- Aceite: importar mesma página/janela duas vezes não duplica; múltiplas páginas e falhas/retry funcionam; falha de uma conexão isolada; detectar atualização/estorno; frequência configurável e sem PATCH restrito; testes mocks e validação controlada pelo usuário.

**FIN-16 | Conciliação e categorização (P0; FIN-13, FIN-15)**  
- Matching conservador, origem múltipla, categoria por regras, revisão/confirmar/desfazer, preservar correções manuais, operação transacional.
- Aceite: notificação e Open Finance consolidam uma única compra inequívoca, duas compras idênticas não são mescladas erroneamente, ambiguidade é revisável, estorno e alteração são tratados, importação repetida idempotente.

**FIN-17 | Mobile: integrações e revisão (P0; FIN-12, FIN-14, FIN-16)**  
- Conexões/contas vinculadas, status, permissão da captura, última atualização, sync manual de leitura, lista pendências, revisão e categoria; mensagens de erro acionáveis.
- Aceite: sem credenciais Pluggy no aparelho, estado de Inter bloqueado visível, usuário resolve correspondência, vê origem e status, UI funciona com dados persistidos no servidor.

**FIN-18 | Importação OFX (P1 do MVP; FIN-16)**  
- Seleção/compartilhamento seguro do arquivo, parser com limites de tamanho, validação, preview de conta/período, confirmação, pipeline idempotente, descarte do arquivo temporário. Não persistir extrato bruto sem necessidade.
- Aceite: importar arquivo sintético 2x sem duplicar; formato inválido rejeitado; identifica correspondências com fontes anteriores; importar extrato de conta Inter sem Open Finance; testar no Android. CSV fica a confirmar conforme formatos.

### Fase 5 — visão financeira e fechamento do MVP

**FIN-19 | Cartões, faturas, parcelas e estornos (P1 do MVP; FIN-15, FIN-16)**  
- Cadastro/consulta de cartões, faturas importadas ou manuais quando necessário, vencimento/competência, plano de parcelas com dados suficientes, estornos, pagamento vinculado.
- Aceite: testes de fechamento de fatura, compra parcelada, pagamento sem dupla contagem, correção/estorno e parcelas importadas vs projetadas; tela de cartão/fatura utilizável; regra documentada e aprovada antes de cálculos.

**FIN-20 | Dashboard e orçamento mensal básico (P1 do MVP; FIN-10, FIN-16, FIN-19)**  
- API de resumo e agregações por período/categoria, distinção confirmado/provisório, limites por categoria; UI com resumo e filtros.
- Aceite: dataset sintético cobre receitas, despesas, transferências, pagamento de fatura, parcelas, estornos e pendências; totais coerentes com política aprovada e testes exatos em centavos; não apresentar resultado como saldo bancário atualizado.

**FIN-21 | Segurança, observabilidade e deploy de homologação (P0 antes de produção; FIN-03 a FIN-20)**  
- Revisar ameaças (tokens, dados, ownership, transporte, dependências), Caddy/HTTPS, configuração segura de Keycloak, isolamento de rede, rate limit, backups criptografados/restore testado, logs e health, retenção, runbook e medição real de recursos.
- Aceite: ambiente de teste reproduzível, não há portas DB públicas nem segredos no repo/APK, health e logs sanitizados, restauração comprovada, testes de autorização, resultado de medição CPU/RAM/disco e instruções de rollback. Deploy na VPS real somente com minha confirmação e variáveis/domínios definidos.

**FIN-22 | Validação ponta a ponta e release Android (P0; FIN-21)**  
- Testes e checklist: login/MFA, manual, captura real, retry/token, Pluggy, reconciliação, OFX, dashboard, logout, revogação, restauração. APK de release assinado com chave do usuário fora do repo, instalação privada e upgrade testados. Não publicar em loja.
- Aceite: cada critério do MVP tem evidência ou limitação explicitamente aceita; APK instala/atualiza e abre; documentação de operação e backup; sem bugs críticos conhecidos; aprovação final do usuário.

## 10. Formato de retorno que espero do Codex

Ao final de cada tarefa, use:

- **Issue e status:** FIN-XX — estado real
- **O que foi implementado:** resumo objetivo
- **Decisões/alterações:** ADRs, arquivos e contratos afetados
- **Testes executados:** comando, resultado, o que não foi possível testar
- **Como eu valido:** passos numerados, pré-requisitos, resultado esperado
- **Limitações e riscos:** inclusive dependências de dados/ambiente reais
- **PR/issue:** links reais se existentes e status do quadro
- **Próxima issue sugerida:** apenas sugerir, aguardar aprovação

## 11. Referências oficiais para consulta durante a implementação

- GitHub Projects: https://docs.github.com/en/issues/planning-and-tracking-with-projects
- GitHub CLI Projects: https://cli.github.com/manual/gh_project
- Keycloak: https://www.keycloak.org/documentation
- OAuth para apps nativos (RFC 8252): https://www.rfc-editor.org/rfc/rfc8252
- Android NotificationListenerService: https://developer.android.com/reference/android/service/notification/NotificationListenerService
- Android WorkManager: https://developer.android.com/topic/libraries/architecture/workmanager
- Android Keystore: https://developer.android.com/privacy-and-security/keystore
- AppAuth Android: https://github.com/openid/AppAuth-Android
- React Native App Auth: https://github.com/FormidableLabs/react-native-app-auth
- Pluggy: https://docs.pluggy.ai/ (confirmar documentação de uso pessoal, contratos e limites vigentes)
- NestJS: https://docs.nestjs.com/
- PostgreSQL: https://www.postgresql.org/docs/

---

**Comece agora exclusivamente pela FIN-00.** Caso falte acesso ao GitHub, proponha os passos de configuração, registre o backlog local quando possível e espere minha autorização para operações remotas. Não avance para FIN-01 até eu aprovar o planejamento.
