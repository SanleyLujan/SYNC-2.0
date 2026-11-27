# Melhorias futuras do SYNC

**Revisão:** 26/11/2026. As funcionalidades disponíveis na versão web/PWA estão implementadas e em uso, conforme confirmação do responsável. Este plano amplia o comportamento da [matriz funcional](IMPLEMENTACOES_REQUISITOS.md). Prioridades são propostas, sem cronograma ou orçamento aprovado.

## Robustez e operação

| ID | Prioridade | Base atual | Evolução | Critério de conclusão | Tópicos |
|---|---|---|---|---|---|
| M01 | Alta | Uploads comuns funcionam; parte usa disco efêmero. Identidade já usa storage privado. | Storage durável para mídias comuns, com limpeza/retenção. | Arquivos preservados após restart/redeploy e autorização/remoção verificadas. | 8/37 |
| M02 | Alta | Refresh rotativo, revogação HTTP e logout; tokens web em localStorage. | Avaliar cookie HttpOnly/CSRF e unificar revogação de sockets. | Sessão revogada recusada em HTTP/socket, sem reativação por resposta atrasada. | 7 |
| M03 | Alta | Chat persistido, presença TTL, leitura, reações, fallback HTTP e fila local de texto. | Identificador idempotente e confirmação de entrega ponta a ponta; isolamento reforçado da fila por conta. | Reenvio cria um registro e troca de conta não mistura pendências. | 24 |
| M04 | Alta | Eventos verificam capacidade e atualizam participantes. | Reserva atômica de vagas concorrentes. | Uma vaga restante admite um participante sob concorrência. | 40 |
| M05 | Alta | CI, testes, migrations, CSP/headers e regressões web implementados. | Staging, restore, carga multiprocesso, dependências, certificado TLS do banco e configuração segura do Swagger. | Evidências datadas de restauração íntegra, concorrência e configuração. | 42 |

## Ampliação do produto

| ID | Base atual | Evolução | Critério de conclusão | Tópicos |
|---|---|---|---|---|
| M06 | Planos 5K/10K/21K com escolha/início locais e semana atual. | Sincronizar na conta, vincular sessões a atividades e adaptar progresso. | Plano disponível em outro dispositivo e conclusão vinculada a treino elegível. | 33 |
| M07 | Grupos públicos/privados, solicitação/aprovação e membros. | Transferência confirmada de administração e entrada por código/deep link. | Administrador válido após transferência e convites com privacidade/revogação. | 39 |
| M08 | Notificações internas, preferências e destinos funcionam. | Web Push se aprovado e lembretes específicos de eventos. | Subscription/VAPID, envio, cancelamento e navegação testados em navegadores compatíveis. | 19/21/40 |
| M09 | PWA recupera tempo/percurso/pausas e aproveita GPS entregue pelo navegador. | Ampliar ensaios, calibrar filtros/auto-pausa e avaliar captura nativa. | Matriz de aparelhos/condições documentada por plataforma. | 9–13 |
| M10 | Descoberta registra curtir/passar; Super Like removido. | Política de reexibição de descartes, conforme decisão de produto. | Critérios preservam bloqueios e decisões persistidas. | 36 |
| M11 | Tema persistido e controles de acessibilidade disponíveis. | Mais auditoria de contraste, foco, leitor de tela e erros. | Fluxos avaliados com teclado/leitor de tela e correções registradas. | 41 |
| M12 | Gamificação, estatísticas, rankings, territórios e segmentos implementados. | Ampliar modalidades, catálogo, agregações e testes de campo/volume. | Regras com unidades, elegibilidade, idempotência e privacidade verificadas. | 25–30/35/38 |

## Possibilidades fora da versão entregue

Premium/pagamentos, BLE, coach de áudio, stories/insights sem entrada ativa, IA generativa e navegação curva a curva exigem decisão de escopo própria. A API de insights atual é determinística. Publicação nativa Android/iOS precisa de homologação e evidências próprias.

No TCC, apresentar a base atual em implementação/resultados e selecionar estas ampliações para trabalhos futuros. Limites concretos permanecem descritos, sem reintroduzir como pendências funções já entregues.
