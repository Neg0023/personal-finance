# ADR 005 — Fontes independentes e conciliação conservadora

**Status** · Aprovado no prompt mestre

O MVP recebe lançamentos manuais, notificações Android de Nubank, Itaú e Inter, leituras de Open Finance via Pluggy Passport e importação OFX. Notificações reconhecidas podem gerar lançamentos provisórios. Evidência bancária ou revisão manual pode confirmar o lançamento. Conta e captura de notificações funcionam sem Open Finance, inclusive para o Inter.

Cada fonte tem sua própria chave idempotente quando identificável. A conciliação associa evidências a uma movimentação consolidada e preserva decisões manuais. Correspondências ambíguas vão para revisão. Compras com mesmo valor e data podem ser legítimas e independentes. Transferências próprias e pagamentos de fatura têm tratamento específico para preservar os totais.

O adaptador Pluggy roda no servidor em modo leitura, com credenciais privadas. A FIN-02 valida contratos, consentimento e limites do plano pessoal por banco. A FIN-16 verifica matching, auditoria e reversão. A FIN-18 valida a contingência por OFX. CSV depende de avaliação específica.
