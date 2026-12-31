# Trabalhando no Personal Finance

O [prompt mestre](prompt-mestre-codex-financas.md) define o escopo, as regras financeiras e os critérios originais. Consulte o [backlog](docs/backlog.md), os [ADRs](docs/adr/README.md) e o registro de validação mais recente em `docs/validation/` antes de começar uma issue. Escreva interface, documentação e relatórios em pt-BR. Use inglês em código, tabelas e endpoints.

## Uma issue por vez

1. Verifique dependências, branch e alterações locais. Apresente objetivo, arquivos prováveis, plano e critérios de aceite. Proponha um ADR e aguarde aprovação para alterar arquitetura acordada.
2. Quando Git estiver configurado, use uma branch por issue e preserve mudanças do usuário. Trabalhe em Red, Green e Refactor onde aplicável. Limite o WIP a uma issue.
3. Rode lint, formatação, typecheck, testes relevantes e build conforme o escopo. Registre comandos, resultados, bloqueios e evidências sintéticas. Atualize documentação, OpenAPI e migrations ou rollback conforme necessário.
4. Marque a issue como **Em validação** e apresente passos de validação manual com ambiente e resultado esperado. Use **Blocked** quando houver impedimento. Abra PR somente se autorizado, com `Refs #N` durante revisão. Peça aprovação explícita antes de marcar **Done**, iniciar outra issue ou fazer merge.
5. Mantenha `docs/backlog.md` como registro enquanto o GitHub estiver indisponível ou pendente de autorização. Confirme destino, acesso e visibilidade antes de criar recursos remotos. Deploy, mudanças em produção e migrations destrutivas exigem autorização específica.

## Arquitetura e invariantes

- Android e React Native com sessão e captura nativas em Kotlin. API NestJS modular e PostgreSQL como fonte financeira. Use as fronteiras dos ADRs para manter ORM, frameworks e integrações fora do domínio.
- Identidade e proprietário derivados da sessão validada. Aplique escopo por proprietário em operações, consultas e jobs. Mantenha tokens e credenciais fora dos logs e do estado JavaScript persistido.
- Modele BRL em centavos inteiros com transporte exato. Diferencie resultado mensal de saldo bancário. Pagamentos de fatura e transferências entre contas próprias têm tratamento próprio no cálculo do consumo.
- Preserve evidências das fontes. Diferencie retries de entrega, deduplicação da origem e conciliação. Faça conciliação automática apenas para correspondências inequívocas. Preserve ajustes manuais e permita revisão e reversão.

## Publicação e dados

- Repositório de portfólio previsto como público e GitHub Project privado por padrão. Issues e PRs do repositório público seguem sua visibilidade. Confirme proprietário, nome e permissões. Use apenas dados sintéticos em testes, documentação, evidências, screenshots, CI, demonstrações e artefatos compartilhados.
- Exclua de Git, canais públicos e artefatos credenciais, tokens, dados financeiros reais, CPFs, IDs reais de conexões e contas, payloads bancários, chaves, URLs privadas e detalhes da infraestrutura real. O titular executa a validação real e compartilha apenas resultados sanitizados compatíveis com essa regra.
- Prepare `.gitignore` e `.env.example` com placeholders antes do primeiro commit. Exclua também keystores, backups, dumps, extratos, certificados/chaves e configurações locais. Use detecção de segredos antes do commit/push e na CI. Revise arquivos rastreados, histórico e artefatos antes da primeira publicação.
- Em caso de exposição, suspenda a publicação e encaminhe revogação, rotação e remediação do histórico. Use permissões mínimas na CI e mocks em contribuições externas. Segredos de produção ficam no ambiente privado.
