# ADR 004 — Keycloak e sessão nativa compartilhada

**Status** · Aprovado no prompt mestre

Keycloak é o provedor de identidade desde a fundação. O app é cliente público e usa Authorization Code com PKCE S256 e navegador do sistema. A API valida access tokens por JWKS, emissor, audiência, algoritmo e validade. Cada usuário financeiro corresponde a `(issuer, sub)` e as operações exigem autorização sobre o recurso. [OAuth para apps nativos](https://www.rfc-editor.org/rfc/rfc8252) · [Documentação oficial do Keycloak](https://www.keycloak.org/documentation)

O refresh token da sessão é a credencial do Worker no MVP. Um gerenciador Kotlin único serve à interface e ao Worker, com armazenamento cifrado apoiado pelo Android Keystore, refresh coordenado e substituição atômica após rotação. O refresh token permanece no módulo nativo. [Android Keystore](https://developer.android.com/privacy-and-security/keystore)

Revogação suspende o envio e mantém pendências vinculadas ao titular. Logout cancela o trabalho autenticado, encerra a sessão e desativa a captura associada. O fluxo de exclusão ou preservação de pendências exige escolha explícita. Reautenticação permite retomar pendências somente para o mesmo titular. FIN-04 a FIN-06 verificam contrato, login e ciclo de vida.
