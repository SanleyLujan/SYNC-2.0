# Requisitos funcionais implementados no SYNC

**Situação vigente: 26/11/2026.** Plataforma: web/PWA. Base de código: commit `890e867` e árvore local revisada. O responsável confirmou nesta data que as funcionalidades disponíveis estão funcionando no uso prático do aplicativo.

## Critério de situação

**Implementado e em uso** descreve o comportamento disponível no escopo atual, sustentado pelo código e pela confirmação do responsável. Testes automatizados complementam essa evidência. A revisão documental não realizou uma nova rodada manual autenticada em produção.

Os IDs **RF-SYNC-01 a RF-SYNC-36** abaixo são identificadores documentais de rastreabilidade. **Não renumeram nem substituem os RF01–RF40 do artigo anterior.** A conciliação dos identificadores acadêmicos está no [guia do TCC](docs/GUIA_TCC.md). Os números 1–42 do [plano](PLANO_CORRECOES_42_TOPICOS.md) identificam tópicos de revisão, não requisitos do artigo.

## Matriz funcional vigente

Todas as linhas desta matriz têm situação **implementado e em uso no escopo descrito**. Condições de permissão, perfil, match, configuração e conectividade fazem parte das regras de cada funcionalidade.

| ID documental | Funcionalidade | Ator | Comportamento implementado | Referência principal |
|---|---|---|---|---|
| RF-SYNC-01 | Cadastro | Visitante | Cadastrar nome, email, senha/confirmação e CPF, com validações da API. | [Código](backend/src/auth/auth.service.ts) |
| RF-SYNC-02 | Confirmação de email | Titular | Confirmar código de seis dígitos, reenviar e respeitar validade/tentativas. | [Código](mobile/src/screens/Auth/VerifyEmailCodeScreen.tsx) |
| RF-SYNC-03 | Login e sessão | Titular | Entrar, manter/renovar sessão, consultar sessões e sair; reabrir o onboarding quando incompleto. | [Código](backend/src/auth/refresh-token.service.ts) |
| RF-SYNC-04 | Login Google web | Titular | Entrar pelo botão Google e estabelecer a sessão SYNC após validação do ID token pelo backend. | [Código](mobile/src/components/GoogleSignInButton.web.tsx) |
| RF-SYNC-05 | Recuperação e alteração de senha | Titular | Solicitar link de recuperação, redefinir senha e alterar senha nos fluxos próprios. | [Código](backend/src/auth/auth.controller.ts) |
| RF-SYNC-06 | Perfil esportivo inicial | Usuário | Informar esportes, nível, objetivos, interesses, disponibilidade, localização e fotos. | [Código](mobile/src/navigation/OnboardingNavigator.tsx) |
| RF-SYNC-07 | Perfil, fotos e privacidade | Usuário | Consultar/editar perfil, ordenar galeria, definir visibilidade e desativar conta com retenção de registros; nível esportivo e nível XP permanecem distintos. | [Código](mobile/src/screens/Profile/EditProfileScreen.tsx) |
| RF-SYNC-08 | Descoberta de parceiros | Usuário | Encontrar perfis compatíveis e usar os filtros disponíveis, respeitando conta ativa e bloqueios. | [Código](mobile/src/screens/Home/DiscoveryScreen.tsx) |
| RF-SYNC-09 | Curtidas e match | Usuário | Curtir/passar, consultar interesses recebidos e abrir match quando o interesse é recíproco. Super Like foi removido. | [Código](backend/src/matching/matching.service.ts) |
| RF-SYNC-10 | Busca e seguir perfil | Usuário | Buscar pessoas e seguir/deixar de seguir; seguir não cria match nem libera dados privados. | [Código](backend/src/follows/follows.controller.ts) |
| RF-SYNC-11 | Bloqueio e denúncia de conta | Usuário | Bloquear/desbloquear e denunciar perfis; denúncia segue para moderação. | [Código](backend/src/users/users.service.ts) |
| RF-SYNC-12 | Mensagens e histórico | Participante de match | Enviar texto/localização e consultar histórico autorizado, com tentativa de reenvio local e fallback HTTP. | [Código](mobile/src/screens/Chat/ChatRoomScreen.tsx) |
| RF-SYNC-13 | Presença, leitura e reações | Participante de match | Consultar presença por heartbeat com TTL de 45 s, indicador de digitação, leitura e reações. | [Código](backend/src/chat/chat-presence.service.ts) |
| RF-SYNC-14 | Feed e comentários | Usuário | Publicar, curtir, comentar, mencionar, reagir e denunciar conteúdo com persistência. | [Código](backend/src/activity-feed/activity-feed.service.ts) |
| RF-SYNC-15 | Mapa, academias e clima | Usuário | Consultar posição permitida, eventos, academias cadastradas no OSM e dados meteorológicos disponíveis. | [Código](mobile/src/screens/Map/MapMainScreen.tsx) |
| RF-SYNC-16 | Planejamento de rota | Usuário | Planejar percurso por modalidade e conservar geometria/destino no treino, com indicação aproximada de desvio. | [Código](mobile/src/components/map/RoutePlannerPanel.tsx) |
| RF-SYNC-17 | Registro de atividade e metas | Usuário | Iniciar após contagem regressiva, registrar GPS/tempo, definir meta e apurar métricas por modalidade. | [Código](mobile/src/screens/Tracking/ActiveTrackingScreen.tsx) |
| RF-SYNC-18 | Pausas e recuperação PWA | Usuário | Pausar/retomar manualmente, optar por auto-pausa e recuperar treino local com pontos/pausas pendentes. | [Código](mobile/src/services/web-tracking-recovery.service.ts) |
| RF-SYNC-19 | Resumo, histórico e GPX | Titular da atividade | Finalizar, consultar resumo/histórico, comparar atividades próprias e exportar percurso autorizado. | [Código](backend/src/activities/activities.controller.ts) |
| RF-SYNC-20 | Compartilhamento de atividade | Atleta/observador autorizado | Criar/revogar link de live e acompanhar posições recebidas por socket e reconciliação REST. | [Código](mobile/src/screens/Live/LiveViewScreen.tsx) |
| RF-SYNC-21 | Estatísticas e recordes | Usuário | Consultar totais agregados, gráficos e recordes com unidades por esporte e contrato de estatísticas v2. | [Código](backend/src/stats/stats.service.ts) |
| RF-SYNC-22 | Missões diárias | Usuário | Receber até três missões compatíveis por conta/dia e progresso por atividades concluídas, com recompensa única. | [Código](backend/src/gamification/gamification.service.ts) |
| RF-SYNC-23 | XP e níveis | Usuário | Receber XP de fontes elegíveis sob teto compartilhado de 100/dia, com nível a cada 500 XP. | [Código](backend/src/gamification/rules.ts) |
| RF-SYNC-24 | Desafios entre matches | Participantes do desafio | Convidar, aceitar/recusar e cumprir objetivo dentro do prazo, com progresso calculado pelo servidor. | [Código](backend/src/challenges/challenges.service.ts) |
| RF-SYNC-25 | Conquistas | Usuário | Consultar catálogo real e desbloquear medalhas por regras implementadas, sem XP adicional. | [Código](backend/src/achievements/achievements.service.ts) |
| RF-SYNC-26 | Rankings | Usuário | Consultar as classificações e recortes disponíveis; ranking de matches e recorte Seguindo têm significados próprios. | [Código](backend/src/ranking/ranking.service.ts) |
| RF-SYNC-27 | Territórios | Usuário com adesão | Participar voluntariamente da captura por percurso concluído e da classificação mensal. | [Código](backend/src/territory/territory.service.ts) |
| RF-SYNC-28 | Segmentos | Usuário com adesão | Criar trecho de atividade própria e consultar esforços calculados de percursos elegíveis e ranking. | [Código](backend/src/segments/segments.controller.ts) |
| RF-SYNC-29 | Grupos públicos e privados | Membro/administrador do grupo | Criar/consultar grupo, entrar/sair quando permitido, solicitar acesso privado e analisar solicitações/membros. | [Código](backend/src/groups/groups.service.ts) |
| RF-SYNC-30 | Eventos esportivos | Organizador/participante | Criar/consultar/cancelar evento, entrar/sair e consultar participação e contagem atualizadas no mapa e detalhes. | [Código](backend/src/events/events.service.ts) |
| RF-SYNC-31 | Notificações internas | Usuário | Consultar notificações no sino, marcar leitura, abrir o destino correspondente e salvar preferências. | [Código](mobile/src/screens/Notifications/NotificationsScreen.tsx) |
| RF-SYNC-32 | Tema e acessibilidade | Usuário | Persistir claro/escuro e ajustar os controles de acessibilidade disponíveis, inclusive redução de movimento. | [Código](mobile/src/screens/Settings/AccessibilityScreen.tsx) |
| RF-SYNC-33 | Planos de treino | Usuário | Escolher plano 5K/10K/21K, guardar escolha/início no dispositivo e consultar semana atual e próximas semanas. | [Código](mobile/src/screens/Training/TrainingPlanScreen.tsx) |
| RF-SYNC-34 | Verificação manual de identidade | Solicitante/administrador | Enviar selfie/frente/verso ao storage privado, acompanhar pedido e receber selo após aprovação administrativa. | [Código](backend/src/verification/verification.service.ts) |
| RF-SYNC-35 | Painel administrativo | Administrador | Analisar denúncias e identidade, decidir ações autorizadas e registrar auditoria. | [Código](mobile/src/screens/Settings/AdminPanelScreen.tsx) |
| RF-SYNC-36 | Segurança, ajuda e suporte | Usuário | Consultar localização atual/recursos do Safety Center, ajuda/termos/privacidade e enviar/consultar suporte disponível. | [Código](mobile/src/screens/Settings/SupportTicketsScreen.tsx) |

## Limites do comportamento entregue

- O PWA registra os pontos GPS que o navegador entrega, contabiliza o tempo por relógio e recupera o treino local. Lacunas de sinal/suspensão formam trechos separados; não há distância reconstruída sem pontos. Auto-pausa inicia desligada na web e só é habilitada por escolha explícita.
- O chat tem presença com TTL, mensagens persistidas, leitura, reações e fila local de texto. Idempotência ponta a ponta por identificador e garantia de entrega exatamente uma vez são evoluções técnicas. Captura/envio novo de áudio e imagem foi retirado da interface; renderizadores de histórico foram mantidos.
- Planos de treino são calendários locais por semana. Vincular cada sessão ao histórico e adaptar automaticamente o plano são evoluções. Insights heurísticos existem na API e em componente sem entrada ativa; IA generativa não integra os requisitos entregues.
- Grupos privados já usam solicitação e aprovação de entrada. Transferência administrativa e entrada por código/deep link podem ampliar esse fluxo. Eventos já verificam capacidade e atualizam participantes; reserva atômica para inscrições simultâneas é uma melhoria de concorrência.
- Notificações internas funcionam no app. Web Push com navegador fechado, Premium/pagamentos, Bluetooth, coach de áudio e stories sem entrada na navegação ficam fora da matriz ativa. Parte das mídias comuns utiliza disco efêmero.

## Evidências e manutenção

Os resultados datados e os comandos de regressão estão em [VALIDACAO_DOCUMENTAL_2026-11-26.md](docs/VALIDACAO_DOCUMENTAL_2026-11-26.md). Arquitetura, unidades, segurança e execução estão na [documentação principal](DOCUMENTACAO.md). Melhorias estão em [MELHORIAS_FUTURAS.md](MELHORIAS_FUTURAS.md).

Revisar esta matriz quando um comportamento entrar, sair ou mudar de escopo. Não transformar um teste de regressão ou uma evolução opcional em requisito funcional ausente.
