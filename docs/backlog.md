# Backlog do Personal Finance

O [prompt mestre](../prompt-mestre-codex-financas.md) mantém o escopo original. Aqui ficam a ordem, o estado e os critérios de aceite para revisão local. O [registro da FIN-00](validation/fin-00.md) reúne propostas e resultados da inspeção.

## Estado e ordem

| Fase | Issues em ordem sugerida | Status |
| --- | --- | --- |
| Planejamento | FIN-00 → FIN-01 e FIN-02 | FIN-00 **Done**. [FIN-01](validation/fin-01.md) **Done**. FIN-02 **Ready** |
| Autenticação e infraestrutura | FIN-03 → FIN-04 → FIN-05 → FIN-06 | Backlog |
| Núcleo financeiro | FIN-07 → FIN-08 → FIN-09 → FIN-10 | Backlog |
| Captura e ingestão | FIN-11 → FIN-12 → FIN-13 | Backlog |
| Open Finance e contingência | FIN-14 → FIN-15 → FIN-16 → FIN-17 e FIN-18 | Backlog |
| Fechamento | FIN-19 → FIN-20 → FIN-21 → FIN-22 | Backlog |

As dependências em cada issue prevalecem quando a ordem admite alternativas. FIN-02 pode ser validada manualmente sem FIN-01, em um ciclo próprio após FIN-00. FIN-06 precisa de validação física antes da captura final. A autorização do Inter afeta a evidência da conexão desse banco. Contas manuais, captura autorizada e OFX têm seus próprios caminhos.

Quadro proposto com **Backlog**, **Ready**, **In Progress**, **Em validação**, **Blocked** e **Done**. Campos de fase, prioridade e dependências, com milestones por fase quando viável. WIP de uma issue. O registro local funciona até a confirmação do proprietário, repositório, Project e permissão. A licença MIT é proposta, sujeita a aprovação.

## Fase 0 · Planejamento

### FIN-00 · Planejamento e organização

- **P0** · Sem dependências.
- **Objetivo** · Inspecionar o workspace e registrar acordos, arquitetura, hipóteses e propostas de stack. Preparar o backlog local e registrar como conectar o GitHub. Implementação e operação remota ficam para etapas autorizadas.
- **Aceite e evidência** · Backlog navegável com ordem, decisões, dúvidas, política de publicação e modo de aprovação. Conferir inventário, links locais e registro de validação. O titular aprova o planejamento.

### FIN-01 · Fundação do monorepo e qualidade

- **P0** · Depende de FIN-00.
- **Objetivo** · Criar apps mínimos, workspace e lockfile. Configurar dev/test, scripts, lint, typecheck, CI, README de portfólio, `.gitignore`, `.env.example` e checagem de segredos antes do primeiro commit.
- **Aceite e evidência** · Instalação em clone limpo, API health e app Android de demonstração; lint, typecheck, testes e builds básicos. Registrar compatibilidade Metro/Gradle e documentar o resultado do teste Android ou o impedimento.

### FIN-02 · Spike do Pluggy Passport

- **P0** · Depende de FIN-00.
- **Objetivo** · Checar documentação e validar por banco autenticação, contas/cartões, transações, faturas, consentimento, histórico, paginação, limites e frequência observada. Usar collection existente somente se disponibilizada e segura para o escopo.
- **Aceite e evidência** · Matriz sanitizada por banco com suportado, indisponível ou não verificado. Registrar a evidência da hipótese de 24h e a prova prática realizada ou pendente. O titular executa testes com dados reais e relata apenas os resultados. Registrar o estado específico do Inter.

## Fase 1 · Autenticação e infraestrutura

### FIN-03 · PostgreSQL e Keycloak local

- **P0** · Depende de FIN-01.
- **Objetivo** · Compose dev com volumes, healthchecks, bancos e roles separados, realm sintético, cliente mobile PKCE, audiência da API e readiness.
- **Aceite e evidência** · Boot/restart, teste de bootstrap/migration, credenciais de app impedidas de acessar o banco do Keycloak, login sintético e configuração dev distinta de produção.

### FIN-04 · JWT, autorização e usuário financeiro

- **P0** · Depende de FIN-03.
- **Objetivo** · Guard JWT/JWKS, `/v1/me`, provisionamento de `(issuer, sub)`, roles e autorização por proprietário.
- **Aceite e evidência** · Testes de integração aceitam access token válido e rejeitam token ausente, expirado, de issuer/audience indevidos ou ID token. Acesso cruzado é negado. Documentar teste sintético.

### FIN-05 · Login/logout OIDC e sessão nativa

- **P0** · Depende de FIN-04.
- **Objetivo** · Implementar AppAuth, redirect, sessão Kotlin, bridge, navegação autenticada, refresh e logout. Propor parâmetros de sessão e MFA.
- **Aceite e evidência** · Navegador abre e retorna ao app Android, `/v1/me` funciona, restart restaura sessão válida e logout bloqueia acesso. Testar troca de titular e conferir ausência de tokens nos logs e na persistência JavaScript.

### FIN-06 · Spike de WorkManager e refresh em segundo plano

- **P0** · Depende de FIN-05.
- **Objetivo** · Validar em aparelho Worker, sessão compartilhada, fila cifrada, revogação e retry com carga sintética em dev. Remover o endpoint temporário do spike ao concluir.
- **Aceite e evidência** · Envio com UI fechada e após término do processo nas condições suportadas, refresh expirado/concorrente/rotacionado, retomada após falha de rede, revogação exigindo reautenticação e isolamento de titulares. Registrar fabricante, reinício, force-stop e limitações observadas. Impedimento na opção A exige decisão explícita antes de mudar a solução.

## Fase 2 · Núcleo financeiro

### FIN-07 · Modelo financeiro e migrations iniciais

- **P0** · Depende de FIN-04.
- **Objetivo** · Propor Money, competência e invariantes de instituição, conta, categoria, transação e origem. Criar migrations, constraints e repositórios mínimos.
- **Aceite e evidência** · Testes unitários e PostgreSQL para precisão, datas, integridade e proprietário. ADR de modelagem com exemplos de transferência, fatura e estorno.

### FIN-08 · API de contas e categorias

- **P0** · Depende de FIN-07.
- **Objetivo** · Implementar cadastro, edição, listagem e arquivamento de instituições, contas e categorias. Registrar contratos OpenAPI.
- **Aceite e evidência** · Testes HTTP de operação, validação, preservação do histórico e acesso por proprietário.

### FIN-09 · Transações manuais e consulta

- **P0** · Depende de FIN-08.
- **Objetivo** · Implementar receita, despesa e transferência manual, consulta paginada, correção, status e idempotência conforme o contrato.
- **Aceite e evidência** · Testes de domínio e HTTP verificam filtros, dono, retries com chave idempotente e transferência própria fora da despesa de consumo.

### FIN-10 · Mobile de contas, categorias e lançamentos

- **P0** · Depende de FIN-05, FIN-08 e FIN-09.
- **Objetivo** · Navegação, formulários, extrato, cache em memória e estados de interface em pt-BR.
- **Aceite e evidência** · Testes de componentes e demonstração Android de cadastro e lançamento/consulta de receita, despesa e transferência. Verificar limpeza de cache na troca de sessão.

## Fase 3 · Captura e ingestão

### FIN-11 · Inbox durável e API de notificações

- **P0** · Depende de FIN-07 e FIN-06.
- **Objetivo** · Endpoint protegido, validação e minimização, unicidade por titular/evento, ACK pós-commit e job com estados e reprocessamento.
- **Aceite e evidência** · Testes concorrentes, transacionais e de autorização cobrem duplicata, ACK perdido, falhas recuperáveis e rejeição de payload inadequado.

### FIN-12 · Captura Android e entrega

- **P0** · Depende de FIN-06 e FIN-11.
- **Objetivo** · Implementar listener, permissão e revogação, filtro de pacote/tipo, fila cifrada e integração com WorkManager e sessão.
- **Aceite e evidência** · Em aparelho, verificar captura autorizada, descarte de OTP/alertas/outros apps, entrega após retorno do servidor e sobrevivência nas condições de ciclo de vida suportadas. Evidências compartilhadas usam exemplos sintéticos.

### FIN-13 · Parsers e lançamentos provisórios

- **P0** · Depende de FIN-11 e FIN-09.
- **Objetivo** · Parsers para Nubank, Itaú e Inter, mapeamento conta/cartão, criação provisória e tratamento seguro de desconhecidos.
- **Aceite e evidência** · Fixtures sintéticas cobrem formato identificado, recusas, repetição, atualização, compras legítimas iguais e dados insuficientes.

## Fase 4 · Open Finance, conciliação e contingência

### FIN-14 · Adaptador Pluggy e conexões

- **P0** · Depende de FIN-02 e FIN-08.
- **Objetivo** · Autenticação no servidor, configuração de itemIds, descoberta e vínculo com contas/cartões, mapeamento e status por conexão.
- **Aceite e evidência** · Testes com mocks e validação manual do titular para um banco quando disponível. Conta manual opera de forma independente, falha do Inter fica isolada e segredos permanecem no servidor.

### FIN-15 · Importação incremental e jobs

- **P0** · Depende de FIN-14 e FIN-09.
- **Objetivo** · Implementar paginação, janela sobreposta, checkpoint, normalização, chaves idempotentes, jobs isolados e sync de leitura.
- **Aceite e evidência** · Mocks cobrem páginas repetidas, retries, atualizações, estornos, concorrência e falha de uma conexão. Conferir contrato observado e frequência configurável na validação controlada.

### FIN-16 · Conciliação e categorização

- **P0** · Depende de FIN-13 e FIN-15.
- **Objetivo** · Associar origens com matching conservador. Criar regras de categoria, fila de revisão e confirmação/reversão auditáveis.
- **Aceite e evidência** · Testes com notificação e dados bancários sintéticos cobrem consolidação inequívoca, ambiguidade, compras iguais, reimportação, estorno e preservação de ajustes manuais.

### FIN-17 · Mobile de integrações e revisão

- **P0** · Depende de FIN-12, FIN-14 e FIN-16.
- **Objetivo** · Mostrar permissão, conexões, atualização, sync de leitura, falhas, origem, estado e ações de revisão.
- **Aceite e evidência** · Em Android, validar resolução de correspondência, estado do Inter, histórico de sync e estados de erro. Credenciais Pluggy permanecem no servidor.

### FIN-18 · Importação OFX

- **P1 do MVP** · Depende de FIN-16.
- **Objetivo** · Selecionar arquivo, validar formato/tamanho, pré-visualizar, confirmar e descartar conteúdo temporário. CSV segue avaliação própria.
- **Aceite e evidência** · Arquivo sintético importado duas vezes gera um conjunto de lançamentos. Mostrar erros de formato, associação com origens existentes e cenário de conta Inter sem Open Finance no Android.

## Fase 5 · Fechamento do MVP

### FIN-19 · Cartões, faturas, parcelas e estornos

- **P1 do MVP** · Depende de FIN-15 e FIN-16.
- **Objetivo** · Propor política de competência e obter aprovação antes dos cálculos. Implementar cadastro, consulta, parcelas, faturas, vínculo de pagamentos e estornos.
- **Aceite e evidência** · Testes e tela demonstram fechamento, pagamento sem dupla contagem, compra parcelada, projeção versus importação e estorno/correção.

### FIN-20 · Dashboard e orçamento mensal

- **P1 do MVP** · Depende de FIN-10, FIN-16 e FIN-19.
- **Objetivo** · Entregar o resumo por período e categoria, estados provisório/confirmado e limites mensais por categoria.
- **Aceite e evidência** · Dataset sintético e testes em centavos cobrem receitas, despesas, parcelas, transferências, pagamentos, estornos e pendências. Em Android, conferir filtros e distinção entre resultado e saldo.

### FIN-21 · Segurança, observabilidade e homologação

- **P0 antes de produção** · Depende de FIN-03 a FIN-20.
- **Objetivo** · Revisar ameaças, TLS, rede, autorização, segredos, rate limit, retenção, observabilidade, backup e rollback. Implantação na VPS real exige autorização própria.
- **Aceite e evidência** · Homologação reproduzível, restore testado, logs sanitizados, portas de banco restritas, controles de autorização e medidas de CPU, RAM e disco.

### FIN-22 · Validação ponta a ponta e release Android

- **P0** · Depende de FIN-21.
- **Objetivo** · Validar os fluxos de login/MFA, manual, captura, retry, Pluggy, conciliação, OFX, dashboard, logout, revogação e restauração. Preparar APK assinado para instalação privada.
- **Aceite e evidência** · Instalação e atualização testadas, chave fora do repo, documentação de operação e backup, critérios do MVP evidenciados ou limitações aceitas explicitamente. Aprovação final do titular.

## Critérios gerais

- Antes de implementar, trazer plano curto, arquivos prováveis, dependências, limites do escopo, riscos e como validar.
- Concluir critérios, testes relevantes, lint, formatação, typecheck e build aplicáveis. Registrar limitações com estado real e evidência sintética.
- Revisar publicação, documentação, contratos e migrations. Validar manualmente quando exigido.
- Encaminhar para **Em validação** com relatório e link real de issue/PR quando houver. Só marcar **Done** após aceite do titular e atualizar o quadro quando autorizado.
