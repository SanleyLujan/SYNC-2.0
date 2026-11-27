# SYNC — Documentação técnica, funcional e operacional

**Autor:** Sanley Lujan

**Revisão documental:** 26/11/2026

**Código-base inspecionado:** `890e867` e árvore local revisada. O responsável confirmou em 26/11/2026 o funcionamento prático das funcionalidades disponíveis no app.

**Plataforma entregue neste escopo:** web/PWA. Existem código e configurações Android/iOS; não há comprovação nesta revisão de publicação/homologação de aplicativos nativos.

## Como usar

Esta referência descreve a implementação atual web/PWA. A situação funcional considera a confirmação de uso do responsável em 26/11/2026 e a conferência do código. A revisão documental não corresponde a uma nova rodada manual autenticada em produção.

- [Requisitos implementados](IMPLEMENTACOES_REQUISITOS.md): funcionalidades disponíveis, atores, comportamento e código.
- [Acompanhamento dos 42 tópicos](PLANO_CORRECOES_42_TOPICOS.md): estado vigente de cada tópico e decisões de escopo.
- [Melhorias futuras](MELHORIAS_FUTURAS.md): ampliações de produto e engenharia.
- [Inventário técnico](docs/INVENTARIO_TECNICO.md): rotas, telas, navegação, migrations e contagens.
- [Modelo de dados](docs/MODELO_DADOS.md): classes TypeORM, campos, tipos e associações.
- [Guia do TCC](docs/GUIA_TCC.md): requisitos acadêmicos, telas, casos de uso, diagramas e burndown.
- [Gamificação](backend/GAMIFICACAO.md): regras de missões, XP, níveis e desafios.
- [Validação de 26/11/2026](docs/VALIDACAO_DOCUMENTAL_2026-11-26.md): evidências e verificações desta atualização.

Documentos históricos de segurança e de planejamento preservam suas datas. Melhorias de robustez e testes adicionais não reclassificam os fluxos atuais como funcionalidades ausentes.

## Índice

1. [Visão geral](#visao-geral)
2. [Arquitetura e stack](#arquitetura)
3. [Estado funcional e os 42 tópicos](#requisitos-complementares)
4. [Telas e fluxos](#telas)
5. [Dados e contratos](#dados)
6. [API e tempo real](#api)
7. [Autenticação, administração e identidade](#autenticacao-e-identidade)
8. [Mapas, GPS e treino](#mapas)
9. [Gamificação e relações sociais](#gamificacao)
10. [Interface, tema e PWA](#design-system)
11. [Segurança e limitações](#seguranca)
12. [Execução local](#execucao-local)
13. [Variáveis de ambiente](#variaveis)
14. [Provisionamento, publicação e recuperação](#operacao-e-recuperacao)
15. [Testes e critérios de aceite](#testes)
16. [Manutenção](#manutencao)

<a id="visao-geral"></a>

## 1. Visão geral

O SYNC é um aplicativo social esportivo para registrar atividades, encontrar pessoas com interesses esportivos, organizar eventos e acompanhar progresso. A interface tem sete abas: **Feed, Descobrir, Mapa, Treinar, Grupos, Chat e Perfil**.

Reúne cadastro/confirmação de email, perfil, descoberta/match, feed, atividades, localização, eventos, grupos, notificações internas e gamificação. Há painel administrativo para denúncias e análise manual de identidade. Os fluxos disponíveis estão implementados e em uso no escopo descrito pela matriz funcional.

Não apresentar como entregues: pagamento real/Premium, sensor Bluetooth, coach de áudio, tracking contínuo com PWA suspenso, Web Push com app fechado, IA generativa, navegação curva a curva ou armazenamento permanente de todas as mídias.

<a id="arquitetura"></a>

## 2. Arquitetura e stack

### 2.1 Organização

```text
Frontend React Native + Expo + React Native Web (PWA / Vercel)
  ├─ HTTPS → API NestJS + Express (Render)
  │           ├─ TypeORM → PostgreSQL (Supabase)
  │           ├─ Storage privado de identidade (Supabase Storage)
  │           ├─ uploads/ locais para parte das mídias comuns
  │           └─ email, clima e consulta de academias
  ├─ Socket.IO → namespaces /chat e /tracking
  └─ chamadas web a mapas, roteamento e geocodificação
```

Autenticação é da API NestJS: **não é Supabase Auth**. Supabase fornece banco e armazenamento privado de identidade.

O backend tem buffers, caches e salas em memória, além de arquivos locais. **Não é totalmente stateless** nem está pronto para escalar horizontalmente sem coordenação adicional de sockets, caches, jobs e armazenamento.

### 2.2 Tecnologias verificadas

Versões são declarações dos manifestos, não afirmações de última versão disponível ou de versão efetivamente implantada. Lockfiles determinam a resolução da instalação.

| Camada | Tecnologia declarada | Função |
|---|---|---|
| Linguagem | TypeScript ^5.3.0 no frontend / ^5.3.3 no backend; TSX nas interfaces | Frontend e backend |
| Interface | React 18.3.1; React Native 0.76.9 | Componentes, telas e estilos |
| Ferramentas | Expo ^52.0.0 | Entrada, desenvolvimento, módulos e exportação web |
| Navegador | React Native Web ~0.19.6 | Renderização web |
| Navegação/estado | React Navigation 6; Zustand 4 | Stacks/abas, sessão e preferências |
| API | NestJS 10; Express ^4.22.1 | HTTP, módulos e controllers |
| Persistência | TypeORM ^0.3.19; pg ^8.11.3 | PostgreSQL |
| Desenvolvimento local | better-sqlite3 ^12.8.0, opcional | SQLite; não reproduz toda a semântica PostgreSQL |
| Tempo real | Socket.IO 4.x | Chat e atividade |
| Mapas | Leaflet ^1.9.4; react-native-maps 1.18.0 | Web / caminho nativo |
| Localização | navigator.geolocation / expo-location ~18 | Navegador / nativo |
| Segurança/mídia | bcrypt, Helmet, class-validator, Multer, sharp | Senhas, headers, validação, uploads e reencodificação de identidade |
| Testes | Jest 29; ts-jest; TypeScript | Testes unitários e verificação estática |
| CI | GitHub Actions, Node.js 20 | Typecheck e testes dos dois projetos |

Fontes: [frontend](mobile/package.json), [backend](backend/package.json), [CI](.github/workflows/ci.yml).

**Expo continua ativo:** entrada `expo/AppEntry.js`, TypeScript estendendo `expo/tsconfig.base`, Metro usando configuração Expo e Vercel executando `expo export --platform web`. TypeScript é a linguagem, não substituto do Expo.

### 2.3 Composição do código

Na base inspecionada, **427 de 448 arquivos de código em backend/mobile são TypeScript/TSX (95,3%)**, correspondendo a **94,3% dos bytes**. Inclui testes/scripts/SQL versionados e exclui dependências, builds, documentos e JSON. Não reproduz a metodologia do GitHub Linguist.

Há **59 arquivos de telas, 73 registros de navegação, 40 classes TypeORM, 18 migrations e 53 arquivos de testes**. Foram identificados **28 controllers**, dos quais **27 montados**, com **174 decorators HTTP**. Controllers declarados dentro de arquivos de módulo também foram contados. Rotas, arquivos e casos de uso são unidades distintas. O [inventário](docs/INVENTARIO_TECNICO.md) pode ser regenerado por script.

### 2.4 Estrutura

| Caminho | Responsabilidade |
|---|---|
| backend/src | Domínios, entidades, DTOs, guards, serviços, migrations e testes |
| backend/sql | Preparação de storage/admin e promoção posterior de contas |
| backend/scripts | Verificações em PostgreSQL isolado via PGlite |
| mobile/App.tsx | Inicialização e entradas por links web |
| mobile/src/screens · navigation | Telas e registros de navegação |
| mobile/src/components · services · utils | Interface, comunicação e cálculos |
| mobile/src/store · theme | Estado e identidade visual |
| mobile/public | Manifesto, ícones e service worker |
| mobile/scripts/postbuild.js | Assets estáticos e metadados PWA do HTML exportado |
| docs | Inventários e apoio ao TCC |

<a id="requisitos-complementares"></a>

## 3. Estado funcional e os 42 tópicos

A situação vigente é **funcionalidades disponíveis implementadas e em uso**, conforme confirmação do responsável em 26/11/2026 e inspeção do código. A [matriz funcional](IMPLEMENTACOES_REQUISITOS.md) descreve 36 comportamentos com rastreabilidade.

| Estado dos tópicos | Quantidade | Significado |
|---|---:|---|
| 🟢 Atendido no escopo atual | 34 | Recurso ou controle disponível no comportamento definido |
| 🔵 Evolução de infraestrutura | 1 | Persistência durável de parte das mídias comuns, item 8 |
| ⚫ Fora do escopo ativo | 7 | Itens 4, 5, 15, 16, 21, 34 e 37: pagamento/Premium, BLE, coach de áudio, Web Push externo, insights sem entrada ativa e stories |

O [acompanhamento](PLANO_CORRECOES_42_TOPICOS.md) conserva a numeração 1–42 e substitui a classificação antiga de 11 resolvidos/25 ou 26 parciais. Os tópicos não são a numeração RF01–RF40 do artigo.

### 3.1 Funcionalidades implementadas

Autenticação por email/senha e Google web; confirmação/recuperação de acesso; sessão/onboarding; perfil e galeria; descoberta, decisões de interesse, match, follow e bloqueios; feed/comentários; chat com presença/TTL; mapa/academias/clima/rota; registro, metas, pausas, recuperação PWA, histórico/GPX e live; estatísticas/recordes; missões/XP/conquistas/desafios/rankings/territórios/segmentos; grupos com solicitação privada; eventos com contagem; notificações internas; tema/acessibilidade; calendário de treino; identidade manual/moderação e suporte.

### 3.2 Condições de uso

Permissão de localização, conectividade, match, conta administrativa, serviços de mapa/email e storage privado são condições dos respectivos fluxos. Em instalação nova, devem ser configurados conforme a seção de operação. Requisitos de configuração não significam ausência da implementação atual.

### 3.3 Evoluções

Sincronizar/adaptar planos, ampliar convites e transferência de administração, fortalecer reservas concorrentes de eventos, idempotência do chat, storage durável, auditorias e staging são [melhorias futuras](MELHORIAS_FUTURAS.md). O comportamento atual e o objetivo de cada melhoria estão separados nesse documento.

<a id="telas"></a>

## 4. Telas e fluxos

A raiz consulta sessão/onboarding. Sem sessão: autenticação; com sessão e onboarding incompleto: preferências esportivas; depois: sete abas.

| Área | Fluxos | Condições |
|---|---|---|
| Autenticação | Apresentação, cadastro, login, código e recuperação | CPF válido e email configurado no cadastro real |
| Onboarding | Esportes, nível, objetivos, interesses, disponibilidade, localização e fotos | Nível esportivo declarado diferente de nível por XP |
| Feed/Descobrir | Publicações, comentários, busca, perfis, interesse e matches | Privacidade, bloqueios e visibilidade |
| Mapa | Eventos, academias, filtros, localização, rota e territórios | Permissão GPS e serviços externos |
| Treinar | Preparação, treino, pausas, recuperação local, resumo e histórico | Captura conforme GPS entregue pelo navegador; unidades por modalidade |
| Perfil | Edição, recordes, conquistas, estatísticas, ranking, desafios e plano de treino | Regras próprias de cada recurso |
| Grupos/Eventos | Criação, participação, aprovação privada, membros e detalhes | Administrador/organizador controla ações restritas |
| Chat | Lista e conversa entre matches | Não prometer entrega offline/presença perfeita |
| Configurações | Tema, notificações, segurança, acessibilidade, identidade e suporte | ADM autorizado também no backend |

Eventos (26/10/2026): mapa, detalhe e “Meus eventos” recebem `participantCount` calculado das participações ativas e `isJoined` da conta atual. Entrada/saída retornam o evento atualizado; o app preserva o estado de participação após reabrir, atualiza dados ao voltar às telas e consulta a contagem a cada 15 segundos enquanto mapa/detalhe estiverem ativos e visíveis. Não há contador independente para reconciliar nem nova coluna/migration.

O [inventário](docs/INVENTARIO_TECNICO.md#telas-e-pontos-de-entrada) relaciona cada arquivo e entrada. Live, confirmação legada e redefinição de senha são ramos diretos no App.tsx por links/tokens.

**CreateStoryScreen.tsx e StoryViewerScreen.tsx não têm entrada na navegação ativa.** Stories são código preservado fora do escopo entregue. O componente IACoachCard também não está montado; sua API usa regras determinísticas.

<a id="dados"></a>

## 5. Dados e contratos

### 5.1 Persistência

O bootstrap usa PostgreSQL quando **NODE_ENV=production**; em desenvolvimento usa SQLite. A CLI de migrations também considera DATABASE_URL para escolher PostgreSQL. Os caminhos diferem: definir apenas DATABASE_URL não altera o bootstrap de desenvolvimento.

Entidades são descobertas por padrão de arquivo. A tabela subscription_transactions pode existir embora a API de assinaturas esteja desmontada. Não apagar legado só porque a interface não o usa.

O [modelo de dados](docs/MODELO_DADOS.md) contém 40 classes e propriedades. Constraints e índices das migrations precisam ser conferidos no DER físico. Coordenadas são numéricas e há cálculos de distância: não afirmar que todas as consultas dependem de PostGIS apenas por uma descrição antiga do pacote.

Domínios: contas/sessões/privacidade; atividades/pontos/comentários/avaliações; likes/matches/follows/chat; feed; grupos/eventos; gamificação; notificações/stories/feedback; identidade; legado de assinaturas.

O catálogo de conquistas é código e seus desbloqueios ficam em **user_achievements**. Missões usam **gamification_rewards**. Metas rápidas são campos de **activities**, não nova tabela. Não inventar entidades adicionais no DER por arrays/JSON serializados.

### 5.2 Unidades e compatibilidade

- Atividades: metros, segundos e kcal estimadas.
- Metas: tipo distance/duration, valor em metros/segundos.
- Corrida: ritmo min/km; ciclismo: velocidade km/h; academia: tempo como medida principal.
- Estatísticas novas: **GET /api/stats?version=2**, schemaVersion 2 e unidades explícitas. Sem versão, mantém contrato legado em km/horas para clientes antigos.
- Totais vêm de atividades concluídas agregadas no servidor, não apenas primeira página de histórico. Calorias históricas ausentes não são reconstruídas.
- XP/missões/territórios usam regras de dia/mês de Brasília onde indicado. Não atribuir esse fuso automaticamente a todos os cron jobs.

<a id="api"></a>

## 6. API e tempo real

O [inventário da API](docs/INVENTARIO_TECNICO.md#api-rest) traz todos os caminhos/handlers. Controllers declaram api/...; não há prefixo global adicional.

| Ação | Endpoint |
|---|---|
| Cadastro/login | POST /api/auth/register · POST /api/auth/login |
| Confirmar email | POST /api/auth/verify-email-code |
| Recuperar/redefinir | POST /api/auth/forgot-password · POST /api/auth/reset-password |
| Sessão | POST /api/auth/refresh · POST /api/auth/logout · GET /api/auth/sessions |
| Perfil | GET/PUT /api/users/me |
| Iniciar/finalizar treino | POST /api/activities/start · PUT /api/activities/:id/finish |
| GPS | POST /api/activities/:id/points · POST /api/activities/:id/points/batch |
| Histórico/recordes | GET /api/activities/history · GET /api/activities/records |
| Live | POST/DELETE /api/activities/:id/share · GET /api/activities/live/:token |
| Administração | GET /api/admin/moderation · PUT /api/admin/verifications/:id |
| Identidade | GET /api/verification/status · POST /api/verification/requests |
| Estatísticas | GET /api/stats?version=2 |
| Conquistas | GET /api/achievements |
| Infraestrutura | GET / · GET /health · GET /api/health |

JWT não substitui verificação de dono, participante, bloqueio ou ADM. Live pública usa token próprio. Health confirma processo respondendo, não verifica individualmente banco, email, storage e provedores.

**Socket.IO**, sem prefixo /api:

- **/chat:** recebe presenceHeartbeat, leaveChat, joinChat, sendMessage, markRead, typing e reactMessage. Emite mensagens, leitura, digitação e reações; a presença usa heartbeat em primeiro plano e TTL de 45 segundos, consultada por REST apenas entre matches válidos sem bloqueio. Há fallback HTTP e fila local de texto. Confirmação idempotente ponta a ponta é evolução.
- **/tracking:** recebe joinActivity, point e finishActivity. Atleta escreve com autenticação; observador precisa do token de live válido. Persistência de buffers e reconciliação REST ajudam em desconexões.
- Revogação HTTP não equivale à revogação imediata de todos os sockets já abertos.

<a id="autenticacao-e-identidade"></a>

## 7. Autenticação, administração e identidade

### 7.1 Cadastro, email e senha

Cadastro valida dados, confirmação/força da senha e CPF. Senha: bcrypt com 12 rounds. CPF: hash SHA-256 com CPF_HASH_SALT do backend. Hash de CPF não é dado anônimo nem prova de identidade.

**CPF_HASH_SALT ausente em produção interrompe o cadastro.** Configurar valor aleatório forte, exclusivo e estável, diferente do JWT_SECRET. Trocar o salt altera a correspondência com hashes históricos e exige plano de compatibilidade/migração.

Confirmação: código de seis dígitos, validade de dez minutos, limite de tentativas/reenvio. Fluxo por token legado também existe. Email via Resend/HTTPS quando configurado, com alternativa SMTP; testar entrega/remetente no ambiente.

Recuperação: link válido por uma hora; redefinição e retorno à conta implementados e confirmados em uso. Cenários de expiração/reuso fazem parte da regressão de manutenção.

Pares novos: **access de 15 minutos e refresh de sete dias**, durações explícitas do serviço, não substituídas pelo JWT_EXPIRATION legado. Tokens novos têm sid; rotação/reuso/revogação são transacionais. Web Locks, quando disponível, coordena abas; resposta atrasada não deve restaurar logout.

No nativo, tokens passam por Expo SecureStore. **No web, o adaptador usa localStorage**, sujeito a XSS. Não documentar Keychain como proteção universal do PWA.

**Login Google web integrado:** LoginScreen renderiza GoogleSignInButton.web quando EXPO_PUBLIC_GOOGLE_CLIENT_ID está configurado. O botão roda em /google-signin.html, envia a credencial ao documento pai por postMessage com origem/janela conferidas, e a API POST /api/auth/google valida o ID token por google-auth-library. GOOGLE_CLIENT_ID/GOOGLE_CLIENT_IDS definem as audiências aceitas. Contas novas/com associação automática seguem as regras Gmail/Workspace; emails de terceiros não são vinculados automaticamente. [Configuração e associação](GOOGLE_LOGIN_DEPLOY.md).

### 7.2 Administração

Caminho: **Perfil → Configurações → Painel administrativo**. Exige **public.users."isAdmin" = true** na base usada pela API. Metadados do Supabase Auth não substituem esse campo.

1. [SQL 01](backend/sql/01-configurar-admin-e-verificacao.sql): prepara coluna quando users existe e bucket privado; não promove ninguém.
2. Pessoa administradora cria sua conta pelo fluxo normal.
3. [SQL 02](backend/sql/02-promover-usuario-admin.sql): responsável informa email exato e confere resultado. Não salvar dados reais no repositório.

Configurações recarrega o perfil. Se a entrada faltar, reabrir/sair e entrar e conferir API/base. O painel lista denúncias de contas/posts e pedidos de identidade, com decisões de moderação e aprovação/recusa auditadas. Denúncia não causa banimento automático.

### 7.3 Identidade manual

- Cliente consulta disponibilidade; backend precisa confirmar bucket privado antes de liberar envio.
- Selfie + frente/verso de documento. JPEG/PNG/WebP, limites de tamanho/decodificação.
- sharp reencoda, remove EXIF/GPS e limita dimensões. Não presumir que todas as mídias do app recebam esse tratamento.
- Objetos privados, URLs assinadas de até cinco minutos e exclusão de API/storage privado do cache genérico.
- Análise usa transação/lock; tenta remover arquivos antes de concluir a decisão. Falhas de remoção/upload abortado podem exigir revisão operacional e limpeza.
- Aprovação altera isVerified e o selo. Não é prova de vida, biometria automática ou validação documental certificada.

Revisar finalidade, retenção de pedidos pendentes, consentimento, acesso e atendimento ao titular antes de usar documentos reais. Código não certifica conformidade legal.

<a id="mapas"></a>

## 8. Mapas, GPS e treino

**Mapa base** desenha ruas; **GPS** dá posição; **locais** vêm de cadastro externo; **roteamento** propõe caminho. Corrigir CARTO não ativa GPS.

| Componente | Implementação | Limite |
|---|---|---|
| Mapa web | Leaflet + tiles raster CARTO | Chave pública de basemap, rede e configuração |
| Tema | Voyager no claro; dark_all no escuro e ajustes visuais | Validar contraste no aparelho |
| Posição web | navigator.geolocation | HTTPS, permissão do site e localização do aparelho |
| Posição nativa | expo-location | Build/permissões e teste físico |
| Cidade/endereço | Nominatim; alternativas de cidade no cliente | Cidade/IP não são fix GPS preciso |
| Academias | API autenticada → Overpass/OSM | Até 100 resultados em 5 km; cobertura cadastral |
| Rotas | FOSSGIS/OSRM por roteadores foot/bike/car | Disponibilidade externa; não certifica segurança da via |

Academias: centro arredondado enviado ao provedor, cache por região e filtro final pelo ponto solicitado. Não usa Google Places nem substitui ausência por locais fictícios.

Roteamento envia origem/destino ao provedor com aviso na tela, timeout, cache e espaçamento. Chave CARTO não fornece esses dados. Políticas/cotas dos provedores precisam ser verificadas no momento de uso; não há promessa de gratuidade ilimitada.

Treino:

- Começa após countdown; cronômetro considera pausas. Lacunas/pontos inválidos não devem inventar deslocamento contínuo.
- Finalização sincroniza e concilia por timestamp. Filas limitadas não eliminam todos os casos de perda de processo/rede.
- Auto-pausa depende da modalidade e calibração; desligá-la não desfaz pausa manual.
- No PWA, a pausa automática começa **desligada**: ficar parado não interrompe o cronômetro. Só volta ligada após ativação explícita no botão existente; preferências antigas que vinham ligadas por padrão são desconsideradas. Ao recuperar uma atividade antiga pausada automaticamente, o app retoma o cronômetro sem desfazer pausas manuais.
- Meta e rota planejada persistem; tracejado separa plano do percurso realizado. Restante/desvio são aproximações, sem voz ou navegação curva a curva.
- Calorias usam esporte, tempo e peso, com altura como fallback conservador; não são medição clínica.
- Detalhe completo, comparação e GPX protegem proprietário. Heatmap é agregado/autenticado; live tem adesão e token temporário.
- Aparição de pessoas depende de permissões/visibilidade. Centro do mapa não prova posição atual.
- **PWA (26/10/2026):** aceita os pontos GPS entregues enquanto a página estiver oculta, salva percurso/horários/pausas localmente por conta e renova a assinatura de localização ao voltar. A recarga recupera atividades com ou sem GPS; em falha de rede, usa a cópia local e reenvia os dados pendentes em ordem quando houver conexão. Logout/finalização limpam a recuperação. Falha de armazenamento gera aviso na tela.
- **Lacunas:** intervalos acima de 15 segundos entre pontos registrados iniciam outro trecho. Mapa do treino, resumo, splits e GPX respeitam a separação e não atribuem distância ao intervalo desconhecido. Uma pausa automática é encerrada ao ocultar a página porque ausência de GPS não comprova imobilidade; pausas manuais são preservadas.
- **Tela apagada (30/10/2026):** no PWA, fixes recebidos com a página oculta não acionam pausa automática. O tempo também é recalculado quando uma posição chega, mesmo com os intervals suspensos. Em trechos contínuos, a filtragem de saltos considera o intervalo real entre timestamps e a modalidade, evitando descartar deslocamentos legítimos apenas por excederem 60 m entre leituras espaçadas. Lacunas reais continuam separadas e pausas manuais continuam descontadas.
- **Limite:** manter a tela aberta/desbloqueada melhora a cobertura. O navegador pode suspender o GPS e deixar trechos sem registro. A implementação e os testes locais não comprovam gravação contínua com tela bloqueada nem substituem ensaios em Android/iOS reais.

<a id="gamificacao"></a>

## 9. Gamificação e relações sociais

Detalhes em [GAMIFICACAO.md](backend/GAMIFICACAO.md).

- Atividade elegível: **2 XP/minuto inteiro**, até **40 por atividade**.
- Missão/desafio: até **20 XP** por conclusão/participante, uma vez por origem.
- **100 XP/dia compartilhados** entre fontes; excedente não acumula para amanhã.
- Nível a cada **500 XP**, sem perda por descanso; distinto do nível esportivo declarado.
- **45 objetivos**, de uma a três missões compatíveis por conta/dia, seleção estável e uma universal. Combinações podem coincidir entre contas.
- Desafios entre matches sem bloqueio, aceite, até três ativos por pessoa, objetivos curtos e prazo 1/3/7 dias. Ambos podem concluir; não é disputa por excesso de exercício.
- Ledger, chave única e lock evitam repetição. Saldo legado preservado uma vez conforme migração.
- Conquistas são medalhas, sem XP adicional; oito regras sem evidência não são oferecidas a novos desbloqueios.
- Territórios: percurso concluído, opt-in e temporada mensal, sem prêmio/XP prometido.
- Segmentos: atividade própria, consentimento para geometria pública, treino com opt-in e tempo calculado; criação de trecho contínuo de 100 m a 5 km. Tempos manuais são recusados.

Plausibilidade não prova exercício humano nem elimina fraude GPS. Teto de XP é regra de produto, não limite médico.

**Seguir** é unilateral; **curtir** demonstra interesse; **match** exige reciprocidade. Follow não concede rota privada nem cria match. Ranking principal usa Matches; segmentos têm recorte Seguindo.

<a id="design-system"></a>

## 10. Interface, tema e PWA

Fonte visual: [colors.ts](mobile/src/theme/colors.ts). Escuro: primária azul, fundo/superfícies escuros; claro: primária coral e superfícies claras. Esta revisão não altera cores/layout.

Preferência é mantida localmente e no perfil. Telas sociais, navegação, mapas e recordes receberam revisões de tema/contraste. A central de acessibilidade oferece os controles implementados; ampliar auditoria de leitor de tela e contraste é manutenção contínua, sem certificação global nesta revisão.

Expo exporta a web; postbuild copia public e injeta metadados. Conferir ícones PWA/nativos, manifesto e HTML em conjunto. Launcher pode manter ícone antigo até atualização/reinstalação. Cor da barra/manifesto não é o tema dinâmico de todas as telas.

Service worker: **sync-v8-csp-20261109**.

- Navegação: rede primeiro e fallback de shell.
- Assets e parte das imagens/tiles: cache.
- API, storage privado, requisições autenticadas e no-store: fora do cache genérico.
- Shell offline não torna as funções autenticadas totalmente offline.
- Handlers push/click existem, **mas subscription/VAPID/envio Web Push não foram implementados**. No web, consultar o sino no app.

Os dois vercel.json têm políticas de segurança sincronizadas, verificadas por mobile/scripts/sync-security-config.cjs --check. O build web executa essa checagem. Conferir Root Directory, deep links e artefatos na publicação.

<a id="seguranca"></a>

## 11. Segurança e limitações

### Controles presentes

Hash de senha; rotação de refresh/revogação HTTP; guards e checagens de dono/match/bloqueio/ADM; DTOs com whitelist; rate limits; Helmet e CORS explícito; privacidade de rotas; opt-in competitivo; identidade privada reencodada; auditoria; migrations RLS/revogação de privilégios; desativação com retenção de registros inativos (sem purga automática; ver [ajustes de 28/09/2026](backend/sql/README.md)).

### Segurança web atual

As correções de novembro estão incorporadas ao código: JavaScript inline e atributos de evento bloqueados na página principal; scripts externalizados no pós-build; CSS dinâmico autorizado por hashes específicos/CSSOM; fontes e mapas adaptados; imagens limitadas a origens explícitas; headers dos dois projetos Vercel sincronizados. A API instala Helmet/CSP/headers antes do parser e aplica HSTS de um ano em produção.

O documento separado **/google-signin.html** permite CSS inline exigido pelo fornecedor e carrega o script oficial do Google. Essa exceção é restrita ao iframe do botão; JavaScript inline permanece bloqueado. Não descrever o documento principal como se ainda usasse a CSP permissiva de setembro. A origem de roteamento **routing.openstreetmap.de** está incluída em connect-src.

CI inclui typecheck/testes dos dois projetos, consistência das políticas, export web e regressões de login/mapa/perfis sob CSP com dados fictícios. Os [registros de segurança](SEGURANCA_WEB_20261109.md) mantêm resultados e limites datados da avaliação externa.

### Limites técnicos e operacionais

1. Tokens web usam localStorage; migrar refresh para cookie HttpOnly/CSRF é evolução. Sessões HTTP são revogáveis; desconectar imediatamente todos os sockets já abertos requer unificação adicional.
2. O caminho atual de TLS PostgreSQL usa rejectUnauthorized: false. Verificação de certificado e proteção contra configuração parcial do Swagger são melhorias de operação.
3. DTOs de classe recebem whitelist/validação global; isso não equivale a validar automaticamente todo corpo inline. API privilegiada e RLS têm responsabilidades diferentes.
4. Chat tem persistência/presença/retentativa local; entrega exatamente uma vez não é garantida. Eventos verificam capacidade no fluxo comum, sem reserva atômica para inscrições simultâneas.
5. Parte das mídias comuns usa disco efêmero. Identidade utiliza storage privado separado. Recuperação PWA depende do armazenamento local disponível.
6. GPS, calorias, sugestões e plausibilidade são estimativas/regras do produto. Captura contínua com navegador suspenso e prova antifraude do exercício não são garantidas.
7. Escalabilidade multiprocesso, restauração de backup, auditorias independentes e scans posteriores precisam de evidência própria. Os scans históricos não certificam toda a aplicação autenticada.

Esses limites delimitam o comportamento entregue e orientam [melhorias](MELHORIAS_FUTURAS.md). Usar dados fictícios nos materiais acadêmicos.

<a id="execucao-local"></a>

## 12. Ambientes e execução local

### Endereços registrados

| Recurso | Endereço |
|---|---|
| Web/PWA | https://sync-2-0-blush.vercel.app |
| API | https://sync-backend-o2zc.onrender.com |
| Health | https://sync-backend-o2zc.onrender.com/health |
| Repositório | https://github.com/SanleyLujan/SYNC-2.0 |
| CI | https://github.com/SanleyLujan/SYNC-2.0/actions |

Endereços configurados, sem medição de disponibilidade/versão remota nesta revisão.

### Desenvolvimento

Pré-requisitos: Git, Node.js 20 compatível com CI e npm. sharp/SQLite podem exigir binários compatíveis.

```bash
git clone https://github.com/SanleyLujan/SYNC-2.0.git
cd SYNC-2.0/backend
npm ci --legacy-peer-deps
npm run start:dev
```

**Antes de iniciar**, criar backend/.env a partir do exemplo, sem reutilizar placeholders como segredos reais. NODE_ENV=development, JWT_SECRET próprio e email de teste. SQLite local é criado/evoluído pelo bootstrap; não presumir paridade com locks/SQL/migrations PostgreSQL.

Em outro terminal:

```bash
cd SYNC-2.0/mobile
npm ci --legacy-peer-deps
npm run web
```

Criar mobile/.env com **EXPO_PUBLIC_API_URL=http://127.0.0.1:3000** para navegador e backend no mesmo computador. **Definir a URL explicitamente antes de iniciar:** o fallback pode apontar para produção, inclusive em localhost. Em celular, loopback é o aparelho; usar endereço acessível de teste e atender HTTPS/permissões para GPS web.

Comandos Expo Android/iOS existem, mas executá-los não comprova publicação em loja, tracking bloqueado ou push. Não usar dados reais de produção em desenvolvimento.

<a id="variaveis"></a>

## 13. Variáveis de ambiente

Fontes: [backend/.env.example](backend/.env.example), [mobile/.env.production.example](mobile/.env.production.example), [render.yaml](render.yaml). Nenhum valor secreto abaixo. Nomes legados Stripe/demo no exemplo não ativam módulo desmontado.

| Escopo | Variáveis | Uso/atenção |
|---|---|---|
| Backend | NODE_ENV, PORT | Runtime; NODE_ENV muda escolha do banco |
| Backend | DATABASE_URL ou DB_HOST, DB_PORT, DB_USERNAME, DB_PASSWORD, DB_NAME | Conexão; URL tem prioridade em produção |
| Backend | DB_SSL, DB_SYNCHRONIZE | TLS/schema; synchronize=false em base existente |
| Backend | JWT_SECRET, JWT_EXPIRATION | Chave e configuração legada; pares novos têm durações explícitas |
| Backend | CPF_HASH_SALT | Obrigatória no cadastro de produção; secreta e estável |
| Backend | FRONTEND_URL | Origens CORS exatas, separadas por vírgula |
| Backend | PUBLIC_WEB_URL, BACKEND_URL | Links públicos/email/arquivos |
| Backend | RESEND_API_KEY, EMAIL_FROM, RESEND_TIMEOUT_MS | Email HTTPS; timeout padrão 8 s |
| Backend | SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS, SMTP_TIMEOUT_MS | Alternativa dependente de conectividade |
| Backend | SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, SUPABASE_KYC_BUCKET | Storage de identidade; role jamais no frontend |
| Backend | GOOGLE_CLIENT_ID, GOOGLE_CLIENT_IDS | Audiências aceitas na validação do login Google web integrado |
| Backend | SWAGGER_USER, SWAGGER_PASS | Configurar juntos ou manter documentação desativada em produção |
| Backend | SENTRY_DSN, SENTRY_RELEASE, RENDER_GIT_COMMIT | Telemetria/release; não prova monitoramento ativo |
| Backend | REMINDERS_DISABLED | Desativa lembretes; a purga automática de contas foi retirada |
| Backend | SEED_TOKEN | Carga fictícia; desnecessária para uso normal/TCC |
| Legado | SUBSCRIPTION_DEMO | Não oferece cobrança com módulo desmontado |
| Público | EXPO_PUBLIC_API_URL | Base da API com/sem /api; injetada no build |
| Público | EXPO_PUBLIC_WEB_URL | Base pública dos links |
| Público | EXPO_PUBLIC_GOOGLE_CLIENT_ID | Client ID público OAuth que habilita o botão Google web no build |
| Público | EXPO_PUBLIC_CARTO_API_KEY | Chave de basemap visível; restrições conforme provedor |

**EXPO_PUBLIC_ é público no bundle.** Nunca usar para JWT_SECRET, senha, CPF_HASH_SALT, service role ou segredo de email. Variáveis de build exigem rebuild.

Não enviar .env, dumps reais, tokens, URLs assinadas, documentos ou conta ADM a quem só documenta o TCC. Segredo exposto exige rotação/revisão; apagar arquivo não revoga credencial.

<a id="operacao-e-recuperacao"></a>

## 14. Provisionamento, publicação e recuperação

### 14.1 Base existente

1. Conferir ambiente/backup recuperável; ensaiar migrations em cópia isolada.
2. Manter NODE_ENV=production e DB_SYNCHRONIZE=false.
3. Publicar backend: bootstrap executa migrations pendentes com migrationsRun.
4. Conferir logs/tabela de migrations/endpoints. Última migration listada: **1790553600000-RetainInactiveAccountsAndLikeDecisions.ts**; a anterior de Google é **1789800000000-AddGoogleSubject.ts**.
5. Verificar/configurar storage e ADM pelos SQLs oficiais se necessário.
6. Publicar frontend depois do backend/migrations e validar.

Não ativar synchronize para “consertar” base existente nem promover usuários sem confirmar o alvo.

### 14.2 Instalação totalmente nova

Não existe migration inicial completa para construir todas as tabelas somente pelas migrations incrementais. Procedimento existente de bootstrap controlado:

1. Criar PostgreSQL/Supabase dedicado; jamais apontar esse processo para a base existente.
2. Preparar bucket privado pelo SQL 01, mesmo antes de users existir.
3. Em ambiente novo **sem acesso público ao aplicativo**, iniciar backend com NODE_ENV=production e DB_SYNCHRONIZE=true uma única vez para schema-base.
4. Parar/reconfigurar para false e fazer novo deploy: aplicar migrations, índices, RLS e ajustes.
5. Conferir todas as migrations, schema/storage e conectividade. Não liberar usuários antes do endurecimento.
6. Configurar email, origens, JWT, CPF salt e storage.
7. Criar contas de teste; cadastrar/promover ADM separadamente.
8. Publicar frontend e executar aceite.

Migration inicial reproduzível e ensaio completo de instalação nova são evoluções de operação. Criação de schema não é restauração de backup.

### 14.3 Publicação

Backend: render.yaml registra rootDir backend, npm/build, início node dist/main.js e healthcheck /health. O plano configurado é free; cotas/condições atuais do provedor não foram verificadas.

Frontend:

```bash
cd mobile
npm run build:web
```

O comando verifica a consistência das políticas, exporta o Expo Web e executa o pós-build, que externaliza scripts e verifica compatibilidade do HTML com CSP. Conferir os artefatos, headers, deep links e assets do deploy.

**Commit/push não comprovam deploy.** Conferir versões, migrations, cache e logs a cada release. A confirmação de funcionamento em uso recebida em 26/11/2026 está registrada como evidência do responsável, sem atribuir à revisão documental uma nova implantação ou teste remoto.

### 14.4 Recuperação

Clone/dependências/variáveis recompõem código/configuração, não dados. Backup precisa contemplar PostgreSQL e mídias necessárias separadamente, com acesso restrito. Disco efêmero pode perder uploads sem cópia. Testar restore isolado e integridade antes do corte.

Não executar migration:revert ou synchronize indiscriminadamente: algumas migrations mantêm segurança e não têm reversão destrutiva. CLI usa [data-source.ts](backend/src/config/data-source.ts); não presumir que carregue .env como ConfigModule. Fornecer variáveis ao processo por método seguro antes de **npm run migration:show** / **npm run migration:run**.

### 14.5 Diagnóstico

| Sintoma | Conferir |
|---|---|
| Cadastro 500 / CPF_HASH_SALT | Variável no backend correto; não remover proteção |
| Email ausente | Provedor/remetente, timeout, spam e logs sem expor token |
| API KEY REQUIRED | Chave CARTO no build; não é erro de GPS |
| Sem posição no mapa | HTTPS, permissão, localização do aparelho, fix e preferências |
| Rota falha | Provedor, perfil, timeout e CSP efetiva |
| ADM ausente | users.isAdmin, base/API correta, recarregar perfil |
| Identidade indisponível | Bucket privado, credenciais backend e endpoint status |
| Ícone/web antigos | Deploy, manifesto/postbuild, cache e instalação PWA |
| Stats/missões falham | Backend/migrations antes do frontend; contrato v2 |
| Chat/live perde conexão | Reconexão, sessão/token e buffers; memória não é durável |

<a id="testes"></a>

## 15. Testes e aceite

Em backend e mobile:

```bash
npm run typecheck
npm test -- --runInBand
```

Backend: npm run build. Web: npm run build:web, seguido das regressões correspondentes à mudança. CI inclui a regressão web de segurança e perfis além dos testes/tipos.

Os [resultados de 26/11/2026](docs/VALIDACAO_DOCUMENTAL_2026-11-26.md) distinguem árvore local, testes automatizados, revisão estática e relato de uso. A contagem de testes não representa porcentagem de cobertura ou quantidade de funcionalidades.

Scripts check-gamification.cjs e check-red-topics.cjs em backend/scripts usam PGlite com banco descartável isolado. Não equivalem a carga multiprocesso em PostgreSQL ou acesso ao Supabase real.

### Regressão contínua

Registrar versão/data, ambiente, dispositivo/navegador, contas fictícias, passos, esperado e observado. Os roteiros de missões, XP, desafios, relações, estatísticas, identidade, GPS e live permanecem úteis para futuras releases; não constituem uma lista de funcionalidades ainda não implementadas.

Requisitos e limites estão na [matriz](IMPLEMENTACOES_REQUISITOS.md). Backlog de ampliação em [melhorias futuras](MELHORIAS_FUTURAS.md).

<a id="manutencao"></a>

## 16. Manutenção documental

Ao alterar comportamento, atualizar matriz de requisitos, acompanhamento dos 42 tópicos, melhorias, inventários e testes pertinentes. O README resume o estado vigente. Referências de configuração/deploy apontam para este documento.

A revisão de 26/11/2026 atualiza o estado funcional, incorpora entregas de setembro a novembro e separa melhorias do escopo em uso. O histórico anterior está identificado em documentacao-tcc/historico. O relato de uso do responsável, testes e limites técnicos têm origem explícita.

Para o TCC, usar docs/RESUMO_PARA_TCC.md e docs/GUIA_TCC.md. Manter os IDs RF01–RF40 do artigo e conciliá-los com os identificadores RF-SYNC desta documentação. Datas do burndown devem vir de registros reais.
