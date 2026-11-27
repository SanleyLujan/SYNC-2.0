# Acompanhamento dos 42 tópicos do SYNC

**Revisão vigente:** 26/11/2026. **Situação funcional:** o responsável confirma funcionamento prático dos recursos disponíveis no app. Esta matriz substitui a classificação de setembro/outubro.

## Como interpretar

- 🟢 **Atendido no escopo atual:** comportamento implementado e em uso; regressões e ampliações seguem no ciclo de manutenção.
- 🔵 **Evolução de infraestrutura:** uso atual disponível com limitação conhecida de persistência.
- ⚫ **Fora do escopo ativo:** recurso removido/oculto ou código sem entrada no produto entregue.

**34 tópicos atendidos, 1 evolução de infraestrutura e 7 fora do escopo ativo = 42 tópicos.** Esta contagem não representa 42 requisitos funcionais nem percentual de cobertura de testes. A [matriz funcional](IMPLEMENTACOES_REQUISITOS.md) documenta os comportamentos disponíveis; o [plano de melhorias](MELHORIAS_FUTURAS.md) reúne evoluções.

Testes adicionais, auditoria e implantação em nova infraestrutura não significam que a função atual esteja incompleta. Funcionalidade em uso também não comprova garantias adicionais como entrega exatamente uma vez, reservas concorrentes atômicas ou GPS contínuo com navegador suspenso.

## Acompanhamento dos 42 tópicos

| # | Estado | Tópico atual | Situação implementada/decisão de escopo | Rastreabilidade | Manutenção ou evolução |
|---:|:---:|---|---|---|---|
| 1 | 🟢 | Verificação de identidade | Envio privado, análise manual e selo implementados; disponibilidade do storage é conferida antes do envio. | RF-SYNC-34/35 | Manter configuração privada e regressão de aprovação/recusa. |
| 2 | 🟢 | Privacidade das atividades | Detalhe/GPX/comparação exigem autorização; heatmap agregado e live por token. | RF-SYNC-19/20 | Ampliar E2E de acesso cruzado. |
| 3 | 🟢 | Autorização do chat | Salas exigem participação no match; digitação e mensagens verificam acesso. | RF-SYNC-12/13 | Repetir regressões de autorização nas releases. |
| 4 | ⚫ | Pagamento Stripe | Retirado do produto ativo; módulo de assinatura não montado. | Fora do escopo | Reavaliar somente com cobrança e confirmação reais. |
| 5 | ⚫ | Premium | Planos, publicidade e promessas de entitlement retirados. | Fora do escopo | Definir modelo comercial antes de eventual reintrodução. |
| 6 | 🟢 | Recuperação de senha | Solicitação de link, redefinição e retorno à conta disponíveis. | RF-SYNC-05 | Manter testes de validade/reuso. |
| 7 | 🟢 | Sessão e onboarding | Access/refresh, rotação, revogação HTTP, logout e recuperação de estado implementados. | RF-SYNC-03/06 | Unificar revogação de sockets e avaliar cookies HttpOnly. |
| 8 | 🔵 | Persistência das mídias | Uploads comuns funcionam no arranjo atual; parte dos arquivos fica em disco efêmero. Identidade usa storage privado separado. | Infraestrutura | Migrar mídias comuns para armazenamento durável. |
| 9 | 🟢 | Live de atividade | Compartilhamento por token, revogação, reconexão e reconciliação REST disponíveis. | RF-SYNC-20 | Ampliar testes em redes/aparelhos distintos. |
| 10 | 🟢 | Últimos pontos GPS | Finalização aguarda flush e reconcilia pontos locais por timestamp. | RF-SYNC-17/19 | Manter regressão em falha de rede. |
| 11 | 🟢 | Tempo ativo e histórico | Countdown fora do treino; tempo desconta pausas e histórico usa paginação correta. | RF-SYNC-17/19 | Manter regressões de pausas e relógio. |
| 12 | 🟢 | Pausa automática | Opt-in na web, preferência explícita persistida e pausa manual preservada; sinal ausente não significa imobilidade. | RF-SYNC-18 | Calibração contínua por modalidade/dispositivo. |
| 13 | 🟢 | Recuperação de treino PWA | Percurso, início e pausas preservados por conta; retomada de GPS e reenvio de pendências. Tempo inclui períodos ocultos; lacunas não inventam distância. | RF-SYNC-18 | Ampliar matriz de navegadores e aparelhos. |
| 14 | 🟢 | Metas rápidas | Metas em distância/duração, progresso, aviso e persistência na atividade. | RF-SYNC-17 | Ampliar modalidades conforme regras definidas. |
| 15 | ⚫ | Sensor Bluetooth | Acesso e convite BLE ocultos. | Fora do escopo | Eventual integração exige dispositivos e regras de compatibilidade. |
| 16 | ⚫ | Coach de áudio | Controles e serviço silencioso removidos; feedback tátil permanece quando suportado. | Fora do escopo | Reavaliar áudio somente com reprodução e preferências reais. |
| 17 | 🟢 | Métricas esportivas | Calorias estimadas, voltas, elevação e unidades apuradas por modalidade. | RF-SYNC-17/21 | Comparar estimativas em sessões controladas. |
| 18 | 🟢 | Recordes pessoais | API e apresentação de primeiro/novo recorde por modalidade implementadas. | RF-SYNC-21 | Ampliar regras de modalidades. |
| 19 | 🟢 | Notificações internas | Conteúdo persistido, leitura e abertura da tela de destino implementados. | RF-SYNC-31 | Melhorar variedade textual com uso. |
| 20 | 🟢 | Preferências e tema | Preferências de notificação na conta e tema claro/escuro persistidos. | RF-SYNC-31/32 | Manter regressões entre sessões. |
| 21 | ⚫ | Web Push externo | Web/PWA informa uso do sino interno; subscription/VAPID/envio com navegador fechado não integram a entrega. | Fora do escopo | Adicionar Web Push se entrar no escopo. |
| 22 | 🟢 | Safety Center | Compartilhamento descrito corretamente como localização atual. | RF-SYNC-36 | Uma futura live de segurança terá escopo e consentimentos próprios. |
| 23 | 🟢 | Moderação, identidade e comentários | Denúncias reais, painel restrito, análise auditada, menções e reações implementados. | RF-SYNC-14/34/35 | Manter regressões de privacidade e permissões. |
| 24 | 🟢 | Chat e presença | Texto/localização, histórico, leitura, reações, fallback REST e outbox local; presença por heartbeat/TTL de 45 s. | RF-SYNC-12/13 | Ampliar idempotência e confirmação de entrega ponta a ponta. |
| 25 | 🟢 | Conquistas | Catálogo de regras reais e desbloqueio persistido/idempotente; medalhas sem XP adicional. | RF-SYNC-25 | Ampliar catálogo com evidências calculáveis. |
| 26 | 🟢 | Missões diárias | 45 objetivos, seleção por conta/dia e modalidade, progresso por atividade e recompensa única. | RF-SYNC-22 | Manter regressão de virada do dia e isolamento. |
| 27 | 🟢 | XP e níveis | Fonte única no backend: 2 XP/min, até 40 por atividade, 20 por missão/desafio, teto 100/dia, nível por 500 XP. | RF-SYNC-23 | Ampliar testes de concorrência em PostgreSQL. |
| 28 | 🟢 | Territórios | Captura por percurso concluído, adesão explícita, processamento idempotente e temporada mensal. | RF-SYNC-27 | Ampliar testes de campo/temporada. |
| 29 | 🟢 | Segmentos | Trechos de atividade própria, consentimento, reconhecimento por percurso e ranking calculado. | RF-SYNC-28 | Ampliar ensaios de percurso e plausibilidade. |
| 30 | 🟢 | Desafios | Convite/aceite entre matches, prazo e metas válidas, progresso automático e recompensa dos participantes. | RF-SYNC-24 | Manter regressão de aceite, expiração e reenvio. |
| 31 | 🟢 | Academias no mapa | Consulta autenticada ao OSM/Overpass com fonte, filtro, cache e estados de carregamento/vazio/falha. | RF-SYNC-15 | Melhorar cobertura com fontes verificáveis. |
| 32 | 🟢 | Rota planejada | Modalidade e geometria persistidas no treino, indicação de percurso/desvio e distância restante aproximada. CSP inclui routing.openstreetmap.de. | RF-SYNC-16 | Navegação curva a curva é evolução independente. |
| 33 | 🟢 | Planos de treino | Escolha 5K/10K/21K, início salvo localmente e consulta da semana/planejamento disponíveis. | RF-SYNC-33 | Vincular sessões às atividades e sincronizar/adaptar planos. |
| 34 | ⚫ | Insights/IA Coach | API de sugestões determinísticas e componente existem; o componente não está montado no fluxo atual. | Fora do escopo | Definir entrada e nome adequado; IA generativa seria outro projeto. |
| 35 | 🟢 | Seguir, interesse e ranking | Follow unilateral, curtir/passar, match recíproco e recortes do ranking diferenciados. | RF-SYNC-09/10/26 | Manter regressão em duas contas e bloqueios. |
| 36 | 🟢 | Descoberta e decisões | Curtir/passar persistidos em likes.islike; galeria e perfil acessíveis. Super Like removido em setembro. | RF-SYNC-07/08/09 | Reciclagem de descartes é evolução de produto. |
| 37 | ⚫ | Stories | API/entidades/telas preservadas, sem entrada registrada na navegação ativa. | Fora do escopo | Reavaliar somente junto de integração e storage durável. |
| 38 | 🟢 | Estatísticas | Contrato v2, totais do histórico completo, unidades e fuso corrigidos; calorias persistidas quando calculadas. | RF-SYNC-21 | Ampliar regressão com históricos extensos. |
| 39 | 🟢 | Grupos | Públicos/privados, solicitação/aprovação, membros e ações administrativas disponíveis. | RF-SYNC-29 | Transferência administrativa e convite/deep link são ampliações. |
| 40 | 🟢 | Eventos | Criação, participação/saída, contagem de inscrições ativas, estado por conta e atualização periódica disponíveis. | RF-SYNC-30 | Fortalecer reserva de vagas concorrentes e lembretes específicos. |
| 41 | 🟢 | Tema e acessibilidade | Tema persistido e telas sociais, mapas, recordes e navegação revisados; controles de acessibilidade disponíveis. | RF-SYNC-32 | Ampliar auditoria de contraste e leitor de tela. |
| 42 | 🟢 | Base técnica e qualidade | Typecheck, testes, migrations, CI, CSP/headers e regressões web implementados, incluindo correções de novembro. | Qualidade transversal | Manter staging, restore, carga e revisão independente como evolução operacional. |

## Evidência e histórico

Base desta revisão: código `890e867`, árvore local inspecionada, testes e confirmação de uso do responsável em 26/11/2026. A origem e os limites dos testes estão em [validação documental](docs/VALIDACAO_DOCUMENTAL_2026-11-26.md).

O [plano anterior](documentacao-tcc/historico/PLANO_42_TOPICOS_ATE_2026-10-30.md) foi preservado integralmente, incluindo os registros locais de testes de 04/10, com aviso de histórico. Os estados amarelos, instruções de publicação e frases “ainda pendente” desse arquivo descrevem aquelas rodadas; não são o backlog funcional vigente.

As revisões de segurança de novembro estão em [registro técnico](SEGURANCA_WEB_20261109.md) e [material de segurança para o TCC](TCC_ATUALIZACAO_SEGURANCA_WEB.md). Os achados de scans mantêm suas datas e não são reclassificados como nova varredura nesta atualização.
