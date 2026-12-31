# ADR 003 — Android Online First e entrega durável

**Status** · Aprovado no prompt mestre

O app Android usa React Native com código nativo em Kotlin. A interface organiza features com hooks e mantém cache de consulta em memória. Consultas e lançamentos usam a API. Para entregar notificações já capturadas, o Android mantém uma fila temporária e cifrada de eventos pendentes.

O `NotificationListenerService` exige autorização explícita, filtra bancos e tipos de eventos antes de persistir e descarta OTP, alertas de login e conteúdo pessoal. O Worker recebe uma referência opaca, retenta falhas transitórias e descarta o payload local após ACK durável da API. A recuperação procura pendências persistidas antes de um eventual crash entre gravação e agendamento.

A FIN-06 valida sessão e entrega em segundo plano com carga sintética em aparelho. A FIN-12 verifica captura autorizada e descarte de conteúdo indevido. Atrasos, force-stop, reinício e restrições do fabricante precisam de evidência nas condições efetivamente testadas. [Agendamento persistente no Android](https://developer.android.com/develop/background-work/background-tasks/persistent)
