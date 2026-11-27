# Guia para atualizar o TCC do SYNC

**Revisão:** 26/11/2026. **Autor:** Sanley Lujan. **Base:** código `890e867`, árvore local revisada e confirmação do responsável sobre funcionamento prático nesta data.

## Ordem das fontes

1. [Requisitos implementados](../IMPLEMENTACOES_REQUISITOS.md): escopo funcional vigente.
2. [Documentação principal](../DOCUMENTACAO.md): arquitetura, implementação, regras e operação.
3. [42 tópicos](../PLANO_CORRECOES_42_TOPICOS.md) e [melhorias](../MELHORIAS_FUTURAS.md): situação atual e evoluções.
4. [Inventário](INVENTARIO_TECNICO.md), [modelo de dados](MODELO_DADOS.md) e [validação](VALIDACAO_DOCUMENTAL_2026-11-26.md): código e evidências atuais.
5. [Segurança para o TCC](../TCC_ATUALIZACAO_SEGURANCA_WEB.md): intervenção e achados datados de novembro.

A confirmação de uso do responsável deve aparecer separada dos testes automatizados e scans históricos. Esta revisão não realizou novo experimento com usuários ou nova varredura externa.

## Identificadores de requisitos

Preservar os **RF01–RF40 do artigo**. Os **RF-SYNC-01–RF-SYNC-36** são identificadores documentais da matriz atual; os **42 tópicos** pertencem ao acompanhamento de correções. As numerações não são intercambiáveis.

A redação completa dos 40 RF do artigo não foi reextraída nesta revisão. O material anterior permite a conciliação por grupos abaixo; confirmar cada texto no artigo antes de estabelecer equivalência individual.

| RF do artigo identificados no material anterior | Tratamento atual |
|---|---|
| RF01–RF03: cadastro/acesso | Cadastro, email, sessão e recuperação implementados; incluir Google web onde couber. |
| RF08–RF16: descoberta/chat | Curtir/passar persistidos, match recíproco, follow, chat e presença TTL. Super Like removido. |
| RF19–RF24: eventos/grupos | Criação, participação, contagem e aprovação privada implementadas; transferência/reserva atômica são evoluções. |
| RF25–RF29: mapa/atividades | Mapa, OSM, rota, treino, pausas e recuperação PWA no comportamento real. |
| RF33–RF35: ranking/conquistas | Critérios reais, XP separado de nível esportivo e medalhas sem XP adicional. |
| RF36: Premium | Retirado do escopo ativo. |
| RF37: push | Internas implementadas; Web Push externo fora do escopo atual. |
| RF38–RF39: administração | Moderação e identidade manual disponíveis; relatórios gerais de engajamento não são demonstrados por esse painel. |
| Demais RF | Conciliar a redação original com a matriz; não inventar equivalências. |

## Telas e casos de uso

IDs UC são propostas locais; adaptar à numeração do trabalho. Todos os conjuntos abaixo representam comportamento implementado no escopo descrito.

| UC | Ator | Objetivo/telas | RF-SYNC |
|---|---|---|---|
| UC01 | Visitante/titular | Cadastro, email, login/Google, recuperação/sessão — Auth e links | 01–05 |
| UC02 | Usuário | Onboarding, perfil/fotos — Onboarding, EditProfile, MyProfile | 06–07 |
| UC03 | Usuário | Descoberta, interesse, match, follow e bloqueios — Discovery, LikesReceived, Match, UserSearch, UserProfile, BlockedUsers | 08–11 |
| UC04 | Participante do match | Chat, presença, leitura/reações — ConversationList, ChatRoom | 12–13 |
| UC05 | Usuário | Publicar/interagir/denunciar — Feed, Comments | 14 |
| UC06 | Usuário | Mapa/locais/clima/rota — MapMain, RoutePlannerPanel | 15–16 |
| UC07 | Titular | Treino/meta/pausas/recuperação/histórico/GPX — TrackingMain, ActiveTracking, ActivitySummary, ActivityHistory | 17–19 |
| UC08 | Atleta/observador autorizado | Compartilhar/acompanhar — ActiveTracking, LiveView | 20 |
| UC09 | Usuário | Estatísticas/recordes — MyProfile, Stats, StatsDashboard | 21 |
| UC10 | Usuário/matches | Missões/XP/desafios/conquistas/ranking — MyProfile, Challenges, Achievements, Ranking | 22–26 |
| UC11 | Usuário com adesão | Territórios/segmentos — Territory, SegmentsList, SegmentDetail | 27–28 |
| UC12 | Membro/administrador | Grupos e aprovação privada — Groups, GroupDetail | 29 |
| UC13 | Organizador/participante | Eventos — CreateEvent, EventDetail, MyEvents, MapMain | 30 |
| UC14 | Usuário | Notificações/tema/acessibilidade — Notifications, Settings, Accessibility | 31–32 |
| UC15 | Usuário | Calendário/semana de treino — TrainingPlan | 33 |
| UC16 | Solicitante/administrador | Identidade/moderação — ProfileVerification, AdminPanel | 34–35 |
| UC17 | Usuário | Segurança, ajuda, termos/privacidade e suporte | 36 |

Os [59 arquivos de tela](INVENTARIO_TECNICO.md#telas-e-pontos-de-entrada) incluem reutilizações e componentes auxiliares. Stories e IACoachCard sem entrada ativa ficam fora das capturas de funcionalidades entregues.

## Classes, DER e diagramas

Usar as 40 classes do [modelo atual](MODELO_DADOS.md) e as 18 [migrations](INVENTARIO_TECNICO.md#migrations). O dicionário inclui Google e retenção/decisões de curtidas. Diferenciar FK física de referência lógica; não inventar tabelas para catálogos/arrays. Declarar recortes acadêmicos, como exclusão de stories.

Há conjuntos locais anteriores em docs/diagramas-finais e em pastas de artefatos. Conferir data e recorte antes de reutilizá-los. Esta atualização textual não redesenha nem reemite seus PDFs.

## Protótipos e capturas

Organizar por fluxo: acesso → perfil → descoberta/match/chat → feed → mapa/comunidade → treino/resumo → progresso → configurações/administração. Identificar nome, finalidade, data real e fonte. Usar dados fictícios. Capturas da aplicação não são wireframes de baixa fidelidade.

## Burndown

Usar lista de telas, cronograma e datas reais de aceite. Restante observado = telas no escopo vigente menos telas aceitas; anotar mudanças de escopo. Os 42 tópicos não são 42 telas e os 59 arquivos não são 59 aceites. A confirmação de uso de 26/11 registra o estado nessa data e não permite inventar uma curva histórica. Reconstrução posterior exige registros e identificação como retrospectiva.

Para a redação, usar [RESUMO_PARA_TCC.md](RESUMO_PARA_TCC.md). Funcionalidades prontas ficam em implementação/resultados; ampliações em trabalhos futuros. Preservar datas/limites dos scans e não atribuir à revisão comprovação de impacto social ou segurança absoluta.
