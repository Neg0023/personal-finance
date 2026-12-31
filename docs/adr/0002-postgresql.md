# ADR 002 — PostgreSQL como fonte financeira

**Status** · Aprovado no prompt mestre

PostgreSQL é a fonte de verdade dos dados financeiros. Uma instância hospeda `finance_db` e `keycloak_db`, com roles e acessos separados. A aplicação controla as migrations de seu próprio domínio. O schema do Keycloak é gerenciado pelo Keycloak.

Valores em BRL são representados em centavos inteiros. A FIN-07 propõe o contrato exato e valida precisão, compatibilidade, limites, competência e invariantes. Constraints e transações protegem idempotência, escopo por proprietário e integridade financeira. Consultas, agregações e jobs passam pelas mesmas fronteiras de autorização e persistência do domínio.
