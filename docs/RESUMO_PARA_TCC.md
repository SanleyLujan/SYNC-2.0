# SYNC — base vigente para atualizar o TCC

**Revisão:** 26/11/2026. **Base:** código `890e867`, árvore local revisada e confirmação do responsável de que as funcionalidades disponíveis funcionam no uso prático.

Este texto substitui a orientação de setembro. Classificações antigas como “parcial”, “quebrado” e “aguardando implementação” não descrevem o conjunto dos recursos disponíveis hoje.

## Instrução para revisão do trabalho

> Atualize o TCC usando IMPLEMENTACOES_REQUISITOS.md, DOCUMENTACAO.md, PLANO_CORRECOES_42_TOPICOS.md e MELHORIAS_FUTURAS.md na revisão de 26/11/2026. Preserve a organização acadêmica e a numeração RF01–RF40. RF-SYNC é rastreabilidade documental; os 42 tópicos são outro acompanhamento. Descreva os recursos disponíveis como implementados e em uso, atribuindo a confirmação prática ao responsável. Separe essa evidência dos testes automatizados e scans históricos. Apresente ampliações em trabalhos futuros, explicando o comportamento atual. Preserve limites concretos. Não invente testes de produção, cobertura, datas de aceite, pesquisa, publicação nativa ou funções fora do escopo.

## Resumo e apresentação

Texto-base para adaptação:

> O SYNC é uma aplicação social esportiva disponibilizada na web e como PWA instalável, que integra descoberta de parceiros, interação social, organização de grupos e eventos e registro de atividades físicas. A interface utiliza TypeScript, React Native, Expo e React Native Web; a API utiliza NestJS, TypeORM e PostgreSQL. O escopo implementado inclui autenticação, perfis esportivos, interesses recíprocos, chat, feed, mapas, acompanhamento de atividades e gamificação. O responsável pelo projeto confirmou, em 26 de novembro de 2026, o funcionamento dos recursos disponíveis no uso prático da aplicação. A documentação relaciona os comportamentos ao código e distingue evidências automatizadas, condições de uso e evoluções futuras.

Adaptar metodologia/resultados ao que foi realizado. Esta revisão não demonstrou efeitos sobre sedentarismo, adesão esportiva ou saúde.

## Arquitetura e implementação

| Área | Informação atual |
|---|---|
| Plataforma | Web/PWA; código nativo não comprova publicação Android/iOS. |
| Interface | React 18, React Native 0.76, Expo 52 e React Native Web; TypeScript é a linguagem. |
| Backend/banco | NestJS/Express, TypeORM e PostgreSQL; Supabase fornece banco/storage privado. |
| Autenticação | API própria com JWT, bcrypt, refresh rotativo, OTP e Google web integrado; não usa Supabase Auth. |
| Mapas | Leaflet/CARTO/OSM, academias por Overpass, geolocalização do navegador e roteamento por modalidade. |
| Tempo real | Socket.IO no chat/live; outros recursos podem atualizar via REST. |
| Hospedagem | Frontend Vercel, API Render e PostgreSQL/storage privado Supabase configurados. |
| Segurança web | Correções de novembro: CSP restrita, scripts externalizados, origens explícitas e políticas sincronizadas; exceção de CSS no iframe Google. |

A API mantém memória local para caches/buffers/salas e disco para parte das mídias. Não apresentar como totalmente stateless ou com escalabilidade horizontal demonstrada.

## Funcionalidades implementadas

A [matriz](../IMPLEMENTACOES_REQUISITOS.md) detalha 36 comportamentos: acesso/sessão/onboarding/perfil; descoberta/curtir/passar/match/follow/bloqueios; chat/feed/comentários; mapas/academias/clima/rota; atividades/metas/pausas/recuperação/GPX/live/estatísticas/recordes; missões/XP/conquistas/desafios/rankings/territórios/segmentos; grupos/eventos; notificações internas/tema/acessibilidade/planos; identidade manual/moderação/suporte.

Os 42 tópicos registram **34 atendidos no escopo atual, 1 evolução de infraestrutura e 7 fora do escopo ativo**. Isso não é percentual de requisitos concluídos.

## Correções de interpretação

| Descrição antiga | Atualização |
|---|---|
| Login Google sem integração | Botão e API integrados na web, com configuração OAuth. |
| Presença do chat falsa/inexistente | Heartbeat com TTL de 45 s, restrito ao match; entrega idempotente ponta a ponta é evolução. |
| Grupos privados não funcionam | Solicitação, aprovação/recusa e membros disponíveis; transferência é ampliação. |
| Eventos sem contagem | Inscrições ativas e participação por conta retornam da API e atualizam nas telas. |
| Auto-pausa obrigatória | No PWA inicia desligada, com ativação explícita. |
| Treino perde todo o tempo após bloquear tela | Relógio e recuperação local preservam tempo; pontos recebidos são usados e lacunas ficam separadas. |
| Planos de treino não implementados | Calendários 5K/10K/21K locais disponíveis; vinculação/adaptação são evoluções. |
| Missões/XP/conquistas/desafios desconectados | Apuração no backend por regras reais e persistidas. |
| CSP permite JavaScript inline | Removido na configuração atual; exceção CSS limitada ao documento Google. |
| Super Like pendente | Removido do fluxo em setembro. |

## Regras a preservar

Atividades usam metros, segundos e kcal estimadas. Corrida mostra ritmo, ciclismo velocidade e academia tempo. Estatísticas v2 agregam o histórico completo. Nível esportivo é distinto de nível XP.

XP: 2/minuto elegível, até 40/atividade, até 20/missão ou desafio/participante, teto compartilhado de 100/dia e nível por 500. Missões selecionam até três por conta/dia dentre 45 objetivos. Conquistas são medalhas sem XP extra. Desafios exigem aceite/prazo/atividade elegível e ambos podem concluir.

Territórios/segmentos exigem adesão e percurso elegível, sem prêmios reais prometidos. Identidade é análise manual com documentos privados e selo após aprovação, sem prova de vida automática.

## Resultados e limitações

Usar [validação de 26/11](VALIDACAO_DOCUMENTAL_2026-11-26.md), distinguindo árvore local e commit publicado. Não somar scanners, testes, ocorrências e cenários como a mesma métrica. HostedScan/segurança mantêm datas da avaliação de novembro, sem nova varredura nesta revisão.

Limites atuais: GPS depende do navegador; recuperação depende de armazenamento local; Web Push externo fica fora do escopo; parte das mídias comuns é efêmera; vagas de eventos não são reservadas atomicamente sob concorrência; entrega exatamente uma vez no chat não é garantida; sessão web usa localStorage. Detalhes na documentação principal.

## Trabalhos futuros

Selecionar [melhorias](../MELHORIAS_FUTURAS.md): storage durável, reforço de sessão/chat/eventos, sincronização/adaptação de planos, convites/transferência, Web Push se aprovado, dispositivos, acessibilidade, staging/restore e carga. Explicar o ganho sobre a base funcional entregue.

Premium/pagamentos, BLE, coach de áudio, stories/insights sem entrada ativa, IA generativa e navegação curva a curva são possibilidades de escopo, sem implementação ativa prometida.
