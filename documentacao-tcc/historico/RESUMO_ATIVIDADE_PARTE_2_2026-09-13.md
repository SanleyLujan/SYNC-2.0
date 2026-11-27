# SYNC — atividade da parte 2

> **REGISTRO HISTÓRICO — substituído em 26/11/2026.** Cores, pendências, testes e referências abaixo descrevem a época de elaboração. Para a situação atual, usar [requisitos](../../IMPLEMENTACOES_REQUISITOS.md), [plano vigente](../../PLANO_CORRECOES_42_TOPICOS.md) e [guia do TCC](../../docs/GUIA_TCC.md). O conteúdo foi preservado e os destinos dos links foram ajustados à pasta histórica.


**Revisão:** 13/09/2026 · **Base:** código ba0ea43.

Este arquivo contém somente apoio às cinco entregas do enunciado. É autossuficiente: nomes, campos, tipos, relações e telas estão abaixo. O modelo representa o código inspecionado, não uma auditoria do banco publicado.

## Qual parte usar em cada entrega

| Atividade do enunciado | Parte deste arquivo | O que apresentar |
|---|---|---|
| Wireframes ou protótipos das telas | **Seção 1**; selecionar telas da **seção 2** | Prints identificados do protótipo funcional ou wireframes |
| Tabela de mapeamento das telas × casos de uso | **Seção 2** | Tabela relacionando cada tela apresentada ao ator e caso de uso |
| Diagrama de Classes de Dados | **Seção 3**, com relações da **seção 4.1** | Classes com atributos/tipos e associações |
| Diagrama de Entidade e Relacionamento | **Seções 3 e 4** | Tabelas, campos, PKs, FKs e cardinalidades |
| Project Burndown das telas implementadas | **Seção 5**, selecionando telas da **seção 2** | Gráfico de trabalho restante ideal × observado por data |

## 1. Wireframes ou protótipos das telas

**Prints reais podem representar as telas do protótipo funcional**, pois o enunciado oferece “wireframes ou protótipos”. Confirmar com o professor se capturas são suficientes ou se também deseja demonstração navegável. Prints não são wireframes; se ele exigir wireframes, usar desenhos simplificados.

Para montar a entrega:

1. Capturar as telas dos fluxos escolhidos com dados fictícios, sem documentos pessoais, mensagens privadas ou localização residencial.
2. Numerar cada figura, informar o nome da tela, sua finalidade em uma frase e a fonte: “Captura do aplicativo SYNC, pelos autores, [data real]”.
3. Ordenar por navegação e usar os mesmos nomes na tabela da seção 2. Não incluir telas ausentes/parciais como se estivessem concluídas.

**Fluxos para organizar os prints:**

- Acesso: boas-vindas → cadastro → confirmação de email → perfil inicial; login e recuperação de senha.
- Social: Descobrir → perfil → match → conversa; Feed → comentários.
- Treino: Treinar → treino ativo → resumo → histórico/estatísticas.
- Mapa e comunidade: Mapa → local/evento; Grupos → detalhe.
- Perfil: perfil próprio → configurações; missões/desafios/conquistas.
- Administração: solicitação de verificação → painel de análise, usando exclusivamente dados fictícios.

As sete abas principais são **Feed, Descobrir, Mapa, Treinar, Grupos, Chat e Perfil**. Não é obrigatório apresentar todos os 59 arquivos abaixo: definir o recorte com o professor. Preservar a aparência atual do app.

## 2. Tabela de telas × casos de uso

Os IDs UC01–UC19 são propostas locais para esta atividade. Se o grupo já usa outra numeração, apenas substituir os IDs. O ator de cada tela é obtido pelos seus UCs.

### 2.1 Casos de uso e atores

| UC | Ator | Caso de uso |
|---|---|---|
| UC01 | Visitante | Cadastrar, confirmar email e entrar |
| UC02 | Titular da conta | Redefinir senha por link de recuperação |
| UC03 | Usuário | Preencher, consultar e editar perfil esportivo |
| UC04 | Usuário | Publicar, curtir, comentar e denunciar conteúdo |
| UC05 | Usuário | Descobrir, demonstrar interesse, seguir e bloquear perfis |
| UC06 | Participante do match | Consultar e enviar mensagens |
| UC07 | Usuário | Localizar-se, consultar academias/eventos e planejar rota |
| UC08 | Usuário; observador com link autorizado | Registrar treino; compartilhar ou acompanhar atividade |
| UC09 | Usuário | Consultar histórico, resumo, recordes e estatísticas |
| UC10 | Usuário/membro/criador | Criar, participar e administrar grupo |
| UC11 | Usuário/organizador | Criar evento, participar ou cancelar participação |
| UC12 | Usuário/matches | Acompanhar missões, desafios, XP, conquistas e ranking |
| UC13 | Usuário com adesão | Participar de territórios e segmentos |
| UC14 | Usuário | Consultar notificações e alterar preferências |
| UC15 | Usuário | Solicitar verificação de identidade |
| UC16 | Administrador | Analisar denúncias e pedidos de identidade |
| UC17 | Usuário/visitante conforme tela | Consultar ajuda, segurança, termos, privacidade e suporte |
| UC18 | Usuário | Consultar calendário de treino — parcial |
| UC19 | Usuário | Criar/visualizar story — integração de entrada pendente |

### 2.2 Telas reais para selecionar e mapear

Os nomes abaixo são os identificadores técnicos das telas. Na entrega, pode usar título em português acompanhado desse identificador. Há **59 arquivos**, incluindo componentes auxiliares e telas parciais; isso não significa 59 telas prontas.

| Tela | UC | Finalidade/conteúdo |
|---|---|---|
| `LoginScreen` | UC01/UC02 | Email e senha; entrar, recuperar senha e ir ao cadastro. |
| `RegisterScreen` | UC01 | Nome, email, CPF, senha e confirmação; criar conta e continuar para confirmação. |
| `ResetPasswordScreen` | UC02 | Nova senha e confirmação; salvar redefinição. |
| `SplashScreen` | UC01 | Carregamento; encaminhamento para entrada, onboarding ou app. |
| `StravaLandingWeb` | UC01 | Apresentação web usada pela tela de boas-vindas; não contar como fluxo independente. |
| `VerifyEmailCodeScreen` | UC01 | Código recebido por email; verificar e reenviar código. |
| `VerifyEmailScreen` | UC01 | Resultado da confirmação por link legado. |
| `WelcomeScreen` | UC01 | Apresentação do SYNC; ações para entrar e criar conta. |
| `ChallengesScreen` | UC12 | Missões e desafios; modalidade, objetivo curto, prazo e pessoa desafiada; convidar/aceitar/recusar. |
| `ChatRoomScreen` | UC06 | Histórico de mensagens, entrada de texto e mídia/localização; enviar e reagir. Entrega/presença não garantidas. |
| `ConversationListScreen` | UC06 | Lista de conversas de matches; selecionar conversa. |
| `CreateEventScreen` | UC11 | Título, modalidade, data/hora, local e demais dados do evento; criar. |
| `EventDetailScreen` | UC11 | Dados, participantes e comentários; participar/cancelar participação. |
| `MyEventsScreen` | UC11 | Eventos associados ao usuário; abrir detalhes. |
| `CommentsScreen` | UC04 | Lista e entrada de comentários; responder por texto, mencionar e reagir. |
| `FeedScreen` | UC04 | Publicações, autor, mídia/texto e métricas; publicar, curtir, comentar e denunciar. |
| `UserSearchScreen` | UC05 | Busca por nome e resultados de perfis. |
| `GroupDetailScreen` | UC10 | Dados do grupo e participantes; entrar/sair e ações de administração permitidas. |
| `GroupsScreen` | UC10 | Lista de grupos e criação; nome, descrição/modalidade e privacidade no fluxo de cadastro. |
| `DiscoveryScreen` | UC05 | Cartão de pessoa, fotos e dados esportivos; filtros, curtir e descartar. Super Like parcial. |
| `LikesReceivedScreen` | UC05 | Lista de interesses recebidos; abrir perfil. |
| `MatchScreen` | UC05/UC06 | Confirmação de interesse recíproco; acesso à conversa. |
| `HelpScreen` | UC17 | Orientações e ajuda de uso. |
| `PrivacyScreen` | UC17 | Informações de privacidade. |
| `TermsScreen` | UC17 | Termos de uso. |
| `LiveViewScreen` | UC08 | Mapa e progresso compartilhado por link temporário; estados de reconexão/encerramento. |
| `MapMainScreen` | UC07 | Mapa, localização, filtros, academias OSM e eventos; centralizar, abrir local e planejar rota. |
| `TerritoryScreen` | UC13 | Mapa de territórios e temporada; iniciar atividade com participação voluntária. |
| `NotificationsScreen` | UC14 | Lista de notificações internas e estado de leitura. |
| `AvailabilityScreen` | UC03 | Selecionar disponibilidade para atividades. |
| `HobbiesScreen` | UC03 | Selecionar interesses/hobbies. |
| `LevelScreen` | UC03 | Escolher nível esportivo: iniciante, intermediário ou avançado. |
| `LocationScreen` | UC03 | Solicitar localização e configurar referência geográfica. |
| `ObjectivesScreen` | UC03 | Selecionar objetivos esportivos. |
| `PhotosScreen` | UC03 | Selecionar fotos e concluir perfil inicial. |
| `SportsScreen` | UC03 | Escolher modalidades esportivas. |
| `AchievementsScreen` | UC12 | Catálogo e conquistas desbloqueadas com suas regras. |
| `BlockedUsersScreen` | UC05 | Lista de bloqueados; desfazer bloqueio. |
| `EditProfileScreen` | UC03 | Dados pessoais/esportivos, fotos e preferências de perfil; salvar alterações. |
| `MyProfileScreen` | UC03/UC09/UC12 | Perfil próprio, métricas, XP/nível e missões; editar e acessar recursos do perfil. |
| `StatsScreen` | UC09 | Estatísticas e progresso do perfil. |
| `UserProfileScreen` | UC05 | Perfil de outra pessoa, publicações e informações permitidas; seguir, demonstrar interesse, bloquear/denunciar conforme ação disponível. |
| `RankingScreen` | UC12 | Classificação esportiva e recortes disponíveis; distinguir Matches de Seguindo e de XP. |
| `SegmentDetailScreen` | UC13 | Trecho, percurso e classificação; iniciar participação voluntária. |
| `SegmentsListScreen` | UC13 | Lista de trechos esportivos; abrir detalhe. |
| `AccessibilityScreen` | UC14 | Preferências de acessibilidade; cobertura global ainda parcial. |
| `AdminPanelScreen` | UC16 | Contas/posts denunciados e pedidos de identidade; analisar, aprovar/recusar ou aplicar ação de moderação. |
| `ProfileVerificationScreen` | UC15 | Selfie, documento frente e verso e situação do pedido; solicitar análise. |
| `SafetyCenterScreen` | UC17 | Orientações de segurança e compartilhamento de localização atual, não live contínua. |
| `SettingsScreen` | UC14/UC15/UC16 | Preferências, tema claro/escuro, segurança e acesso às áreas de suporte/identidade; entrada ADM condicionada. |
| `SupportTicketsScreen` | UC17 | Chamados de suporte, descrição e protocolo/situação. |
| `StatsDashboardScreen` | UC09 | Totais/gráficos de atividades; período e modalidades, com unidades apropriadas. |
| `CreateStoryScreen` | UC19 | Composição de story; arquivo existente sem entrada integrada identificada. |
| `StoryViewerScreen` | UC19 | Visualização de stories; arquivo existente sem entrada integrada identificada. |
| `ActiveTrackingScreen` | UC08 | Cronômetro, distância/ritmo ou velocidade, mapa e meta; pausar, retomar, finalizar e controlar compartilhamento. |
| `ActivityHistoryScreen` | UC09 | Histórico de atividades; selecionar registro. |
| `ActivitySummaryScreen` | UC08/UC09 | Resultado de treino, tempo/distância/calorias e avaliação; foto/legenda e compartilhamento permitido. |
| `TrackingMainScreen` | UC08 | Modalidade, meta rápida, opções de treino e ação Iniciar; academia por tempo, modalidades de deslocamento por distância. |
| `TrainingPlanScreen` | UC18 | Calendário de treino; conclusão vinculada/adaptação ainda não implementadas. |

**Tabela final da atividade:** selecionar as telas apresentadas e usar as colunas **Figura/Tela · Ator · UC · Caso de uso**. Os dados para preencher ator/caso de uso estão na seção 2.1; não é necessário outro documento.

**Cuidados de estado:** Story tem entrada pendente; calendário de treino, Super Like, chat, grupos/eventos e acessibilidade têm lacunas. Administração/identidade dependem de configuração privada. Não apresentar Premium, Bluetooth, coach de áudio ou push web com app fechado como entregues. A existência da tela não substitui teste de aceite.

## 3. Dados para o Diagrama de Classes e o DER

**Para classes:** usar o nome da classe e cada atributo no formato nome: tipo; completar associações com a seção 4.1. Não acrescentar métodos de serviços, como login() ou calcularXP(), às entidades de dados.

**Para DER:** usar o nome da tabela após o travessão, campos persistidos, PKs e relações da seção 4. Não criar colunas para propriedades de associação/inversa.

Foram mantidas as **40 classes e 436 propriedades reais** para que o arquivo continue autossuficiente. Retirados código de decorators, defaults, índices somente de desempenho e orientações de infraestrutura. Se o desenho usar apenas parte do modelo, identificar o recorte.

### 3.1 Legenda curta

- **PK:** chave primária; **UQ:** valor/combinação única; **NULL:** aceita nulo. Coluna comum sem NULL é obrigatória.
- **Associação/inversa:** propriedade de navegação UML, não coluna extra. A FK está indicada na seção 4.1.
- O nome da coluna é igual ao atributo, exceto quando aparece **coluna=...**.
- Tipos SQL apresentados são os declarados; **inferido(T)** significa que o ORM infere do tipo T. Em relações, o tipo pode ser ajustado à PK referenciada; não presumir o tipo físico do banco publicado.
- string = texto; number = número; boolean = lógico; Date = data/hora; T[] = lista; Record = dicionário. Tipos próprios estão na seção 3.3.
- **text [JSON/lista]** armazena conteúdo serializado; não representa uma tabela separada. **jsonb** é o tipo JSON nativo declarado.
- A nulabilidade abaixo vem do mapeamento, pois algumas propriedades TypeScript não declaram null apesar de permiti-lo.
- Na base PostgreSQL, datas condicionadas a ambiente usam timestamp. Não foram incluídos valores reais de usuários.

### 3.2 Classes, tabelas e campos

#### User — users

Conta, perfil esportivo, preferências, permissões e saldo de XP.

| Atributo: tipo UML | Persistência / relação |
|---|---|
| `id: string` | uuid; PK |
| `name: string` | inferido(string)(100) |
| `email: string` | inferido(string)(255); UQ |
| `password: string` | inferido(string) |
| `bio: string &#124; null` | text; NULL |
| `prompts: { q: string; a: string }[] &#124; null` | text [JSON]; NULL |
| `territoryColor: string &#124; null` | varchar(30); NULL |
| `avatarUrl: string &#124; null` | varchar; NULL |
| `bannerUrl: string &#124; null` | text; NULL |
| `profilePhotos: string[] &#124; null` | text [JSON]; NULL |
| `birthDate: string &#124; null` | varchar; NULL |
| `weightKg: number &#124; null` | real; NULL |
| `heightCm: number &#124; null` | real; NULL |
| `gender: string &#124; null` | varchar(10); NULL |
| `sports: string[] &#124; null` | text [lista]; NULL |
| `level: SportLevel` | varchar |
| `objectives: string[] &#124; null` | text [lista]; NULL |
| `hobbies: string[] &#124; null` | text [lista]; NULL |
| `availability: string[] &#124; null` | text [lista]; NULL |
| `latitude: number &#124; null` | real; NULL |
| `longitude: number &#124; null` | real; NULL |
| `city: string &#124; null` | varchar; NULL |
| `isProfileVisible: boolean` | inferido(boolean) |
| `showLocation: boolean` | inferido(boolean) |
| `isActive: boolean` | inferido(boolean) |
| `onboardingCompleted: boolean` | inferido(boolean) |
| `emailVerified: boolean` | inferido(boolean) |
| `emailVerificationToken: string &#124; null` | varchar; NULL |
| `emailVerificationExpires: Date &#124; null` | timestamp; NULL |
| `emailVerificationAttempts: number` | inferido(number) |
| `resetPasswordToken: string &#124; null` | varchar; NULL |
| `resetPasswordExpires: Date &#124; null` | timestamp; NULL |
| `failedLoginAttempts: number` | inferido(number) |
| `lockedUntil: Date &#124; null` | timestamp; NULL |
| `lastLoginAt: Date &#124; null` | timestamp; NULL |
| `lastLoginIp: string &#124; null` | varchar; NULL |
| `twoFactorSecret: string &#124; null` | varchar; NULL |
| `twoFactorEnabled: boolean` | inferido(boolean) |
| `subscriptionTier: string` | varchar(20) |
| `subscriptionExpiresAt: Date &#124; null` | timestamp; NULL |
| `isVerified: boolean` | inferido(boolean) |
| `isAdmin: boolean` | inferido(boolean) |
| `pushNotificationsEnabled: boolean` | inferido(boolean) |
| `emailNotificationsEnabled: boolean` | inferido(boolean) |
| `inAppNotificationsEnabled: boolean` | inferido(boolean) |
| `themeMode: 'dark' &#124; 'light'` | varchar(10) |
| `cpfHash: string &#124; null` | varchar(64); NULL |
| `totalXP: number` | inferido(number) |
| `gamificationStartedAt: Date` | timestamp |
| `createdAt: Date` | timestamp |
| `updatedAt: Date` | timestamp |
| `deletedAt: Date &#124; null` | timestamp; NULL |
| `sentLikes: Like[]` | Inversa de Like.fromUser |
| `receivedLikes: Like[]` | Inversa de Like.toUser |
| `sentMessages: Message[]` | Inversa de Message.sender |
| `createdEvents: Event[]` | Inversa de Event.creator |
| `eventParticipations: EventParticipant[]` | Inversa de EventParticipant.user |
| `activities: Activity[]` | Inversa de Activity.user |

#### RefreshToken — refresh_tokens

Registro de sessão/renovação de acesso; armazena hash do token, não seu valor bruto.

| Atributo: tipo UML | Persistência / relação |
|---|---|
| `id: string` | uuid; PK |
| `userId: string` | coluna=user_id; inferido(string) |
| `user: User` | Associação → User; FK user_id |
| `familyId: string` | inferido(string)(36) |
| `tokenHash: string` | inferido(string)(64); UQ |
| `expiresAt: Date` | timestamp |
| `used: boolean` | inferido(boolean) |
| `revoked: boolean` | inferido(boolean) |
| `userAgent: string &#124; null` | varchar(200); NULL |
| `ipMasked: string &#124; null` | varchar(45); NULL |
| `createdAt: Date` | timestamp |

#### BannedCpf — banned_cpfs

Hash de CPF bloqueado e motivo; chave primária não é id UUID.

| Atributo: tipo UML | Persistência / relação |
|---|---|
| `cpfHash: string` | varchar(64); PK |
| `reason: string &#124; null` | varchar(200); NULL |
| `createdAt: Date` | timestamp |

#### UserBlock — user_blocks

Bloqueio direcionado entre dois usuários.

| Atributo: tipo UML | Persistência / relação |
|---|---|
| `id: string` | uuid; PK |
| `blocker_id: string` | inferido(string) |
| `blocker: User` | Associação → User; FK blocker_id |
| `blocked_id: string` | inferido(string) |
| `blocked: User` | Associação → User; FK blocked_id |
| `createdAt: Date` | timestamp |

#### UserReport — user_reports

Denúncia de conta e revisão administrativa.

| Atributo: tipo UML | Persistência / relação |
|---|---|
| `id: string` | uuid; PK |
| `reporter_id: string` | inferido(string) |
| `reporter: User` | Associação → User; FK reporter_id |
| `reported_id: string` | inferido(string) |
| `reported: User` | Associação → User; FK reported_id |
| `reason: ReportReason` | varchar |
| `description: string` | text; NULL |
| `status: ModerationStatus` | varchar |
| `reviewed_by: string &#124; null` | varchar; NULL |
| `reviewedAt: Date &#124; null` | timestamp; NULL |
| `createdAt: Date` | timestamp |

#### AuditLog — audit_logs

Registro de evento de segurança/auditoria; userId não tem relação ORM declarada.

| Atributo: tipo UML | Persistência / relação |
|---|---|
| `id: string` | uuid; PK |
| `userId: string &#124; null` | varchar(64); NULL |
| `event: SecurityEvent` | varchar(40) |
| `ipMasked: string &#124; null` | varchar(45); NULL |
| `userAgent: string &#124; null` | text; NULL |
| `detail: string &#124; null` | text; NULL |
| `createdAt: Date` | timestamp |

#### VerificationRequest — verification_requests

Pedido de identidade com chaves privadas dos arquivos, estado e revisão.

| Atributo: tipo UML | Persistência / relação |
|---|---|
| `id: string` | uuid; PK |
| `user_id: string` | inferido(string) |
| `user: User` | Associação → User; FK user_id |
| `selfieKey: string &#124; null` | text; NULL |
| `documentFrontKey: string &#124; null` | text; NULL |
| `documentBackKey: string &#124; null` | text; NULL |
| `status: VerificationStatus` | varchar |
| `reviewed_by: string &#124; null` | varchar; NULL |
| `rejectionReason: string &#124; null` | text; NULL |
| `reviewedAt: Date &#124; null` | timestamp; NULL |
| `createdAt: Date` | timestamp |
| `updatedAt: Date` | timestamp |

#### Activity — activities

Treino registrado, métricas, metas, compartilhamento e participação opcional em segmentos/territórios.

| Atributo: tipo UML | Persistência / relação |
|---|---|
| `segmentsOptIn: boolean` | inferido(boolean) |
| `territoryOptIn: boolean` | inferido(boolean) |
| `territoryProcessed: boolean` | inferido(boolean) |
| `plannedRoute: Array<{ latitude: number; longitude: number }> &#124; null` | text [JSON]; NULL |
| `id: string` | uuid; PK |
| `user: User` | Associação → User; FK user_id |
| `user_id: string` | inferido(string) |
| `sport: string` | inferido(string)(50) |
| `startTime: Date` | inferido(Date) |
| `endTime: Date` | inferido(Date); NULL |
| `pausedAt: Date &#124; null` | timestamp; NULL |
| `pausedDuration: number` | integer |
| `distance: number` | real |
| `duration: number` | integer |
| `avgPace: number &#124; null` | real; NULL |
| `avgSpeed: number &#124; null` | real; NULL |
| `goalType: 'distance' &#124; 'duration' &#124; null` | varchar(20); NULL |
| `goalValue: number &#124; null` | integer; NULL |
| `goalReachedAt: Date &#124; null` | timestamp; NULL |
| `calories: number` | integer |
| `elevationGain: number` | real |
| `laps: Array<{ number: number; time: number; distance: number }> &#124; null` | text [JSON]; NULL |
| `isCompleted: boolean` | inferido(boolean) |
| `liveToken: string &#124; null` | varchar; NULL |
| `liveTokenExpiresAt: Date &#124; null` | timestamp; NULL |
| `photoUrls: string[] &#124; null` | text [lista]; NULL |
| `caption: string &#124; null` | text; NULL |
| `cheersCount: number` | inferido(number) |
| `points: ActivityPoint[]` | Inversa de ActivityPoint.activity |
| `createdAt: Date` | timestamp |

#### ActivityPoint — activity_points

Ponto GPS e instante pertencentes a uma atividade.

| Atributo: tipo UML | Persistência / relação |
|---|---|
| `id: string` | uuid; PK |
| `activity: Activity` | Associação → Activity; FK activity_id |
| `activity_id: string` | inferido(string) |
| `latitude: number` | real |
| `longitude: number` | real |
| `altitude: number` | real; NULL |
| `segmentStart: boolean` | inferido(boolean) |
| `timestamp: Date` | inferido(Date) |

#### ActivityRating — activity_ratings

Avaliação subjetiva de uma atividade pelo usuário.

**UQ:** `(activity_id, user_id)`.

| Atributo: tipo UML | Persistência / relação |
|---|---|
| `id: string` | uuid; PK |
| `activity_id: string` | inferido(string) |
| `activity: Activity` | Associação → Activity; FK activity_id |
| `user_id: string` | inferido(string) |
| `user: User` | Associação → User; FK user_id |
| `energy: number &#124; null` | int; NULL |
| `satisfaction: number &#124; null` | int; NULL |
| `rpe: number &#124; null` | int; NULL |
| `pain: number &#124; null` | int; NULL |
| `workoutType: string &#124; null` | varchar(20); NULL |
| `weatherFelt: string &#124; null` | varchar(20); NULL |
| `notes: string &#124; null` | text; NULL |
| `createdAt: Date` | timestamp |

#### ActivityComment — activity_comments

Comentário diretamente associado a uma atividade.

| Atributo: tipo UML | Persistência / relação |
|---|---|
| `id: string` | uuid; PK |
| `activity: Activity` | Associação → Activity; FK activity_id |
| `activity_id: string` | inferido(string) |
| `user: User` | Associação → User; FK user_id |
| `user_id: string` | inferido(string) |
| `content: string` | text |
| `mentioned_user_ids: string[]` | text [lista] |
| `createdAt: Date` | timestamp |

#### ActivityKudos — activity_kudos

Curtida/reconhecimento em atividade; diferente de curtida em post do feed.

**UQ:** `(activity_id, user_id)`.

| Atributo: tipo UML | Persistência / relação |
|---|---|
| `id: string` | uuid; PK |
| `activity: Activity` | Associação → Activity; FK activity_id |
| `activity_id: string` | inferido(string) |
| `user: User` | Associação → User; FK user_id |
| `user_id: string` | inferido(string) |
| `createdAt: Date` | timestamp |

#### CommentReaction — comment_reactions

Reação com emoji a comentário de atividade.

**UQ:** `(comment_id, user_id, emoji)`.

| Atributo: tipo UML | Persistência / relação |
|---|---|
| `id: string` | uuid; PK |
| `comment: ActivityComment` | Associação → ActivityComment; FK comment_id |
| `comment_id: string` | inferido(string) |
| `user: User` | Associação → User; FK user_id |
| `user_id: string` | inferido(string) |
| `emoji: string` | varchar(8) |
| `createdAt: Date` | timestamp |

#### ActivityFeedPost — activity_feed_posts

Publicação do feed, com mídia, texto e cópia de métricas; activity_id é referência lógica opcional.

| Atributo: tipo UML | Persistência / relação |
|---|---|
| `id: string` | uuid; PK |
| `user_id: string` | inferido(string) |
| `user: User` | Associação → User; FK user_id |
| `activity_id: string &#124; null` | varchar; NULL |
| `caption: string &#124; null` | text; NULL |
| `photoUrl: string &#124; null` | text; NULL |
| `distanceKm: number` | float |
| `durationSeconds: number` | inferido(number) |
| `avgPace: number` | float |
| `calories: number` | inferido(number) |
| `sport: string &#124; null` | varchar(40); NULL |
| `likesCount: number` | inferido(number) |
| `commentsCount: number` | inferido(number) |
| `createdAt: Date` | timestamp |

#### FeedComment — feed_comments

Comentário em publicação do feed.

| Atributo: tipo UML | Persistência / relação |
|---|---|
| `id: string` | uuid; PK |
| `post_id: string` | inferido(string) |
| `post: ActivityFeedPost` | Associação → ActivityFeedPost; FK post_id |
| `user_id: string` | inferido(string) |
| `user: User` | Associação → User; FK user_id |
| `text: string` | text |
| `mentioned_user_ids: string[] &#124; null` | text [JSON]; NULL |
| `createdAt: Date` | timestamp |

#### FeedCommentReaction — feed_comment_reactions

Reação com emoji a comentário do feed.

**UQ:** `(comment_id, user_id, emoji)`.

| Atributo: tipo UML | Persistência / relação |
|---|---|
| `id: string` | uuid; PK |
| `comment_id: string` | inferido(string) |
| `comment: FeedComment` | Associação → FeedComment; FK comment_id |
| `user_id: string` | inferido(string) |
| `user: User` | Associação → User; FK user_id |
| `emoji: string` | varchar(12) |
| `createdAt: Date` | timestamp |

#### FeedLike — feed_likes

Curtida em publicação do feed.

**UQ:** `(user_id, post_id)`.

| Atributo: tipo UML | Persistência / relação |
|---|---|
| `id: string` | uuid; PK |
| `user_id: string` | inferido(string) |
| `user: User` | Associação → User; FK user_id |
| `post_id: string` | inferido(string) |
| `post: ActivityFeedPost` | Associação → ActivityFeedPost; FK post_id |
| `createdAt: Date` | timestamp |

#### PostReport — post_reports

Denúncia de publicação e estado de moderação.

**UQ:** `(reporter_id, post_id)`.

| Atributo: tipo UML | Persistência / relação |
|---|---|
| `id: string` | uuid; PK |
| `reporter_id: string` | inferido(string) |
| `reporter: User` | Associação → User; FK reporter_id |
| `post_id: string` | inferido(string) |
| `post: ActivityFeedPost` | Associação → ActivityFeedPost; FK post_id |
| `reason: ReportReason` | varchar |
| `description: string &#124; null` | text; NULL |
| `status: ModerationStatus` | varchar |
| `reviewed_by: string &#124; null` | varchar; NULL |
| `reviewedAt: Date &#124; null` | timestamp; NULL |
| `createdAt: Date` | timestamp |

#### Like — likes

Interesse de uma pessoa por outra; não é curtida do feed.

**UQ:** `(from_user_id, to_user_id)`.

| Atributo: tipo UML | Persistência / relação |
|---|---|
| `id: string` | uuid; PK |
| `fromUser: User` | Associação → User; FK from_user_id |
| `from_user_id: string` | inferido(string) |
| `toUser: User` | Associação → User; FK to_user_id |
| `to_user_id: string` | inferido(string) |
| `isSuperLike: boolean` | inferido(boolean) |
| `createdAt: Date` | timestamp |

#### Match — matches

Interesse recíproco entre dois usuários, que habilita chat.

| Atributo: tipo UML | Persistência / relação |
|---|---|
| `id: string` | uuid; PK |
| `user1: User` | Associação → User; FK user1_id |
| `user1_id: string` | inferido(string) |
| `user2: User` | Associação → User; FK user2_id |
| `user2_id: string` | inferido(string) |
| `createdAt: Date` | timestamp |

#### Follow — follows

Relação unilateral entre seguidor e perfil seguido; não é match.

**UQ:** `(follower_id, following_id)`.

| Atributo: tipo UML | Persistência / relação |
|---|---|
| `id: string` | uuid; PK |
| `follower_id: string` | inferido(string) |
| `follower: User` | Associação → User; FK follower_id |
| `following_id: string` | inferido(string) |
| `following: User` | Associação → User; FK following_id |
| `createdAt: Date` | timestamp |

#### Message — messages

Mensagem de chat em um match.

| Atributo: tipo UML | Persistência / relação |
|---|---|
| `id: string` | uuid; PK |
| `match: Match` | Associação → Match; FK match_id |
| `match_id: string` | inferido(string) |
| `sender: User` | Associação → User; FK sender_id |
| `sender_id: string` | inferido(string) |
| `content: string` | text |
| `type: string` | varchar(10) |
| `isRead: boolean` | inferido(boolean) |
| `reactions: Record<string, string[]> &#124; null` | jsonb; NULL |
| `createdAt: Date` | timestamp |

#### Group — groups

Grupo esportivo e seu administrador.

| Atributo: tipo UML | Persistência / relação |
|---|---|
| `id: string` | uuid; PK |
| `name: string` | inferido(string)(80) |
| `description: string &#124; null` | text; NULL |
| `sport: string &#124; null` | varchar(40); NULL |
| `city: string &#124; null` | varchar(80); NULL |
| `isPrivate: boolean` | inferido(boolean) |
| `inviteCode: string &#124; null` | varchar(16); NULL |
| `avatarUrl: string &#124; null` | text; NULL |
| `coverUrl: string &#124; null` | text; NULL |
| `admin_id: string` | inferido(string) |
| `admin: User` | Associação → User; FK admin_id |
| `memberCount: number` | inferido(number) |
| `totalDistanceKm: number` | float |
| `totalActivities: number` | inferido(number) |
| `members: GroupMember[]` | Inversa de GroupMember.group |
| `createdAt: Date` | timestamp |
| `updatedAt: Date` | timestamp |

#### GroupMember — group_members

Associação de membro ao grupo e seu papel.

**UQ:** `(group_id, user_id)`.

| Atributo: tipo UML | Persistência / relação |
|---|---|
| `id: string` | uuid; PK |
| `group_id: string` | inferido(string) |
| `group: Group` | Associação → Group; FK group_id |
| `user_id: string` | inferido(string) |
| `user: User` | Associação → User; FK user_id |
| `role: GroupRole` | inferido(GroupRole)(16) |
| `contributedKm: number` | float |
| `contributedActivities: number` | inferido(number) |
| `joinedAt: Date` | timestamp |

#### GroupJoinRequest — group_join_requests

Solicitação de entrada em grupo.

**UQ:** `(group_id, user_id)`.

| Atributo: tipo UML | Persistência / relação |
|---|---|
| `id: string` | uuid; PK |
| `group_id: string` | inferido(string) |
| `group: Group` | Associação → Group; FK group_id |
| `user_id: string` | inferido(string) |
| `user: User` | Associação → User; FK user_id |
| `status: GroupJoinRequestStatus` | varchar(16) |
| `createdAt: Date` | timestamp |
| `updatedAt: Date` | timestamp |

#### Event — events

Evento esportivo organizado por usuário.

| Atributo: tipo UML | Persistência / relação |
|---|---|
| `id: string` | uuid; PK |
| `title: string` | inferido(string)(200) |
| `description: string` | text; NULL |
| `sport: string` | inferido(string)(50) |
| `date: Date` | inferido(Date) |
| `latitude: number` | real |
| `longitude: number` | real |
| `address: string` | inferido(string); NULL |
| `maxParticipants: number` | inferido(number) |
| `isFlash: boolean` | inferido(boolean) |
| `creator: User` | Associação → User; FK creator_id |
| `creator_id: string` | inferido(string) |
| `participants: EventParticipant[]` | Inversa de EventParticipant.event |
| `createdAt: Date` | timestamp |
| `updatedAt: Date` | timestamp |

#### EventParticipant — event_participants

Associação entre usuário e evento em que participa.

**UQ:** `(user_id, event_id)`.

| Atributo: tipo UML | Persistência / relação |
|---|---|
| `id: string` | uuid; PK |
| `user: User` | Associação → User; FK user_id |
| `user_id: string` | inferido(string) |
| `event: Event` | Associação → Event; FK event_id |
| `event_id: string` | inferido(string) |
| `joinedAt: Date` | timestamp |

#### EventComment — event_comments

Comentário em evento.

| Atributo: tipo UML | Persistência / relação |
|---|---|
| `id: string` | uuid; PK |
| `event_id: string` | inferido(string) |
| `event: Event` | Associação → Event; FK event_id |
| `user_id: string` | inferido(string) |
| `user: User` | Associação → User; FK user_id |
| `content: string` | inferido(string) |
| `createdAt: Date` | timestamp |

#### Reward — gamification_rewards

Registro de recompensa e dados de gamificação; origem única por usuário.

**UQ:** `(user_id, source)`.

| Atributo: tipo UML | Persistência / relação |
|---|---|
| `id: string` | uuid; PK |
| `user_id: string` | inferido(string) |
| `user: User` | Associação → User; FK user_id |
| `source: string` | inferido(string)(120) |
| `day: string` | inferido(string)(10) |
| `xp: number` | integer |
| `data: any` | text [JSON]; NULL |
| `createdAt: Date` | timestamp |

#### UserAchievement — user_achievements

Desbloqueio de uma conquista por usuário; catálogo de regras não é tabela.

| Atributo: tipo UML | Persistência / relação |
|---|---|
| `claimKey: string &#124; null` | varchar(120); NULL; UQ |
| `id: string` | uuid; PK |
| `user_id: string` | inferido(string) |
| `user: User` | Associação → User; FK user_id |
| `type: AchievementType` | varchar |
| `unlockedAt: Date` | timestamp |

#### Challenge — challenges

Convite/desafio esportivo entre duas pessoas; preserva campos legados sem prometer uso ativo.

| Atributo: tipo UML | Persistência / relação |
|---|---|
| `id: string` | uuid; PK |
| `challenger: User` | Associação → User; FK challenger_id |
| `challenger_id: string` | inferido(string) |
| `challenged: User` | Associação → User; FK challenged_id |
| `challenged_id: string` | inferido(string) |
| `sport: string` | varchar(30) |
| `metric: string` | varchar(20) |
| `target: number` | float |
| `status: ChallengeStatus` | varchar(20) |
| `winner_id: string &#124; null` | varchar; NULL |
| `expiresAt: Date &#124; null` | timestamp; NULL |
| `acceptedAt: Date &#124; null` | timestamp; NULL |
| `ruleVersion: number` | integer |
| `createdAt: Date` | timestamp |

#### Segment — segments

Trecho esportivo com coordenadas, geometria e criador opcional.

| Atributo: tipo UML | Persistência / relação |
|---|---|
| `geometry: Array<{ latitude: number; longitude: number }> &#124; null` | text [JSON]; NULL |
| `id: string` | uuid; PK |
| `name: string` | inferido(string)(100) |
| `description: string &#124; null` | text; NULL |
| `distanceMeters: number` | real |
| `startLat: number` | real |
| `startLng: number` | real |
| `endLat: number` | real |
| `endLng: number` | real |
| `city: string &#124; null` | varchar(80); NULL |
| `sport: string` | varchar(40) |
| `createdBy: string &#124; null` | coluna=created_by; varchar; NULL |
| `creator: User &#124; null` | Associação → User; FK created_by |
| `attemptsCount: number` | inferido(number) |
| `bestTimeSec: number &#124; null` | int; NULL |
| `bestUserId: string &#124; null` | coluna=best_user_id; varchar; NULL |
| `createdAt: Date` | timestamp |

#### SegmentEffort — segment_efforts

Tempo registrado em trecho, com indicador de validação e referência lógica à atividade.

| Atributo: tipo UML | Persistência / relação |
|---|---|
| `verified: boolean` | inferido(boolean) |
| `id: string` | uuid; PK |
| `segmentId: string` | coluna=segment_id; varchar |
| `segment: Segment` | Associação → Segment; FK segment_id |
| `userId: string` | coluna=user_id; varchar |
| `user: User` | Associação → User; FK user_id |
| `activityId: string &#124; null` | coluna=activity_id; varchar; NULL |
| `elapsedSec: number` | coluna=elapsed_sec; int |
| `createdAt: Date` | timestamp |

#### TerritoryCell — territory_cells

Célula territorial e retrato do proprietário; ownerId não declara FK.

| Atributo: tipo UML | Persistência / relação |
|---|---|
| `capturedAt: string` | bigint |
| `cellId: string` | varchar(40); PK |
| `ownerId: string` | varchar(64) |
| `ownerName: string` | varchar(100) |
| `ownerColor: string` | varchar(30) |
| `lat: number` | real |
| `lng: number` | real |
| `claimCount: number` | int |
| `updatedAt: Date` | timestamp |

#### Notification — notifications

Notificação interna persistida para usuário.

| Atributo: tipo UML | Persistência / relação |
|---|---|
| `id: string` | uuid; PK |
| `user_id: string` | inferido(string) |
| `user: User` | Associação → User; FK user_id |
| `type: NotificationType` | varchar |
| `title: string` | inferido(string) |
| `body: string` | inferido(string) |
| `data: string &#124; null` | text; NULL |
| `isRead: boolean` | inferido(boolean) |
| `createdAt: Date` | timestamp |

#### PushToken — push_tokens

Token de dispositivo; existência desta tabela não comprova Web Push.

**UQ:** `(user_id, token)`.

| Atributo: tipo UML | Persistência / relação |
|---|---|
| `id: string` | uuid; PK |
| `user: User` | Associação → User; FK user_id |
| `user_id: string` | inferido(string) |
| `token: string` | inferido(string) |
| `provider: 'expo' &#124; 'fcm' &#124; 'apns'` | inferido('expo' &#124; 'fcm' &#124; 'apns') |
| `platform: string` | inferido(string); NULL |
| `deviceName: string &#124; null` | varchar; NULL |
| `createdAt: Date` | timestamp |
| `lastSeenAt: Date` | timestamp |

#### Feedback — feedback

Feedback, avaliação ou chamado de suporte; usuário pode ser nulo.

| Atributo: tipo UML | Persistência / relação |
|---|---|
| `id: string` | uuid; PK |
| `user_id: string &#124; null` | varchar; NULL |
| `user: User &#124; null` | Associação → User; FK user_id |
| `type: FeedbackType` | varchar(20) |
| `rating: number &#124; null` | int; NULL |
| `message: string` | text |
| `protocol: string &#124; null` | varchar(24); NULL |
| `userAgent: string &#124; null` | varchar(200); NULL |
| `status: string` | varchar(20); NULL |
| `createdAt: Date` | timestamp |

#### Story — stories

Conteúdo temporário; integração das telas e mídia ainda parcial.

| Atributo: tipo UML | Persistência / relação |
|---|---|
| `id: string` | uuid; PK |
| `user: User` | Associação → User; FK user_id |
| `user_id: string` | inferido(string) |
| `mediaUrl: string` | inferido(string) |
| `mediaType: 'image' &#124; 'video'` | inferido('image' &#124; 'video') |
| `caption: string &#124; null` | text; NULL |
| `activity_id: string &#124; null` | varchar; NULL |
| `sport: string &#124; null` | varchar; NULL |
| `distanceKm: number &#124; null` | real; NULL |
| `viewCount: number` | inferido(number) |
| `likeCount: number` | inferido(number) |
| `createdAt: Date` | timestamp |
| `expiresAt: Date` | timestamp |
| `views: StoryView[]` | Inversa de StoryView.story |

#### StoryView — story_views

Associação entre story e pessoa que o visualizou.

**UQ:** `(story_id, viewer_id)`.

| Atributo: tipo UML | Persistência / relação |
|---|---|
| `id: string` | uuid; PK |
| `story: Story` | Associação → Story; FK story_id |
| `story_id: string` | inferido(string) |
| `viewer: User` | Associação → User; FK viewer_id |
| `viewer_id: string` | inferido(string) |
| `viewedAt: Date` | timestamp |

#### SubscriptionTransaction — subscription_transactions

Transação de assinatura legada; API/funcionalidade Premium desativada.

| Atributo: tipo UML | Persistência / relação |
|---|---|
| `id: string` | uuid; PK |
| `user_id: string` | inferido(string) |
| `user: User` | Associação → User; FK user_id |
| `tier: string` | varchar(20) |
| `amountCents: number` | int |
| `status: SubscriptionTransactionStatus` | varchar(16) |
| `paidAt: Date &#124; null` | timestamp; NULL |
| `createdAt: Date` | timestamp |

### 3.3 Tipos próprios e valores

São tipos do código; não criar tabelas para eles. Valores legados não comprovam funcionalidades ativas.

| Tipo | Valores |
|---|---|
| `AchievementType` | `first_activity`, `first_match`, `first_event`, `first_kudos`, `first_story`, `first_comment`, `profile_complete`, `distance_10k`, `distance_50k`, `distance_100k`, `distance_500k`, `distance_1000k`, `distance_2500k`, `activities_10`, `activities_50`, `activities_100`, `activities_365`, `activities_1000`, `streak_3`, `streak_7`, `streak_14`, `streak_30`, `streak_100`, `streak_365`, `social_butterfly`, `matches_50`, `event_creator`, `events_hosted_10`, `event_participant_10`, `super_liker`, `chatty`, `storyteller`, `speed_demon`, `pace_5min`, `pace_4min`, `long_run_21k`, `long_run_42k`, `early_bird`, `night_owl`, `sunrise_run`, `midnight_run`, `multi_sport`, `all_rounder`, `rain_runner`, `heat_warrior`, `cold_hero`, `hill_climber`, `shared_live`, `flash_event`, `weekend_warrior`, `consistency_king`, `comeback_kid`, `city_explorer`, `new_year_run`, `birthday_run` |
| `RatingScale` | `1`, `2`, `3`, `4`, `5` |
| `ChallengeStatus` | `pending`, `accepted`, `declined`, `completed`, `expired` |
| `SecurityEvent` | `login_success`, `login_failure`, `account_locked`, `password_reset_requested`, `password_changed`, `register_success`, `register_failure`, `email_verified`, `email_verification_failure`, `email_verification_resent`, `token_refresh`, `permission_denied`, `admin_action`, `suspicious_activity` |
| `FeedbackType` | `bug`, `suggestion`, `rating`, `support` |
| `GroupJoinRequestStatus` | `pending`, `approved`, `rejected` |
| `GroupRole` | `admin`, `member` |
| `NotificationType` | `new_match`, `new_message`, `event_reminder`, `event_joined`, `achievement_unlocked`, `like_received`, `super_like_received`, `weekly_summary`, `streak_warning`, `event_starting_soon`, `new_event_nearby`, `kom_stolen`, `activity_completed` |
| `SubscriptionTransactionStatus` | `pending`, `paid`, `canceled` |
| `ReportReason` | `inappropriate`, `spam`, `fake_profile`, `harassment`, `other` |
| `ModerationStatus` | `pending`, `dismissed`, `actioned` |
| `SportLevel` | `beginner`, `intermediate`, `advanced` |
| `VerificationStatus` | `pending`, `approved`, `rejected` |

## 4. Relações para os dois diagramas

### 4.1 Associações e cardinalidades

Para UML, localizar as classes das tabelas na seção 3.2. Para DER, usar diretamente as tabelas/colunas abaixo. **O pai tem 0..N registros filhos**; “Pai por filho” indica se cada filho exige 1 pai ou aceita 0..1. As propriedades inversas não criam outra relação.

São **57 associações declaradas no ORM**, não FKs de produção verificadas. CASCADE exclui dependentes; SET NULL mantém o registro sem o vínculo. “—” significa exclusão não explicitada no decorator.

| FK na tabela filha | Tabela pai / PK | Pai por filho | Exclusão |
|---|---|---|---|
| `user_achievements.user_id` | `users.id` | 1 | CASCADE |
| `activity_comments.activity_id` | `activities.id` | 1 | CASCADE |
| `activity_comments.user_id` | `users.id` | 1 | CASCADE |
| `activity_kudos.activity_id` | `activities.id` | 1 | CASCADE |
| `activity_kudos.user_id` | `users.id` | 1 | CASCADE |
| `activity_points.activity_id` | `activities.id` | 1 | CASCADE |
| `activity_ratings.activity_id` | `activities.id` | 1 | CASCADE |
| `activity_ratings.user_id` | `users.id` | 1 | CASCADE |
| `activities.user_id` | `users.id` | 1 | CASCADE |
| `comment_reactions.comment_id` | `activity_comments.id` | 1 | CASCADE |
| `comment_reactions.user_id` | `users.id` | 1 | CASCADE |
| `activity_feed_posts.user_id` | `users.id` | 1 | CASCADE |
| `feed_comment_reactions.comment_id` | `feed_comments.id` | 1 | CASCADE |
| `feed_comment_reactions.user_id` | `users.id` | 1 | CASCADE |
| `feed_comments.post_id` | `activity_feed_posts.id` | 1 | CASCADE |
| `feed_comments.user_id` | `users.id` | 1 | CASCADE |
| `feed_likes.user_id` | `users.id` | 1 | CASCADE |
| `feed_likes.post_id` | `activity_feed_posts.id` | 1 | CASCADE |
| `post_reports.reporter_id` | `users.id` | 1 | CASCADE |
| `post_reports.post_id` | `activity_feed_posts.id` | 1 | CASCADE |
| `refresh_tokens.user_id` | `users.id` | 1 | CASCADE |
| `challenges.challenger_id` | `users.id` | 1 | CASCADE |
| `challenges.challenged_id` | `users.id` | 1 | CASCADE |
| `messages.match_id` | `matches.id` | 1 | CASCADE |
| `messages.sender_id` | `users.id` | 1 | CASCADE |
| `event_comments.event_id` | `events.id` | 1 | CASCADE |
| `event_comments.user_id` | `users.id` | 1 | CASCADE |
| `event_participants.user_id` | `users.id` | 1 | CASCADE |
| `event_participants.event_id` | `events.id` | 1 | CASCADE |
| `events.creator_id` | `users.id` | 1 | CASCADE |
| `feedback.user_id` | `users.id` | 0..1 | SET NULL |
| `follows.follower_id` | `users.id` | 1 | CASCADE |
| `follows.following_id` | `users.id` | 1 | CASCADE |
| `gamification_rewards.user_id` | `users.id` | 1 | CASCADE |
| `group_join_requests.group_id` | `groups.id` | 1 | CASCADE |
| `group_join_requests.user_id` | `users.id` | 1 | CASCADE |
| `group_members.group_id` | `groups.id` | 1 | CASCADE |
| `group_members.user_id` | `users.id` | 1 | CASCADE |
| `groups.admin_id` | `users.id` | 1 | — |
| `likes.from_user_id` | `users.id` | 1 | CASCADE |
| `likes.to_user_id` | `users.id` | 1 | CASCADE |
| `matches.user1_id` | `users.id` | 1 | CASCADE |
| `matches.user2_id` | `users.id` | 1 | CASCADE |
| `notifications.user_id` | `users.id` | 1 | CASCADE |
| `push_tokens.user_id` | `users.id` | 1 | CASCADE |
| `segment_efforts.segment_id` | `segments.id` | 1 | CASCADE |
| `segment_efforts.user_id` | `users.id` | 1 | CASCADE |
| `segments.created_by` | `users.id` | 0..1 | SET NULL |
| `story_views.story_id` | `stories.id` | 1 | CASCADE |
| `story_views.viewer_id` | `users.id` | 1 | CASCADE |
| `stories.user_id` | `users.id` | 1 | CASCADE |
| `subscription_transactions.user_id` | `users.id` | 1 | CASCADE |
| `user_blocks.blocker_id` | `users.id` | 1 | CASCADE |
| `user_blocks.blocked_id` | `users.id` | 1 | CASCADE |
| `user_reports.reporter_id` | `users.id` | 1 | CASCADE |
| `user_reports.reported_id` | `users.id` | 1 | CASCADE |
| `verification_requests.user_id` | `users.id` | 1 | CASCADE |

Exemplos: User 1 — 0..N Activity; Activity 1 — 0..N ActivityPoint; Match 1 — 0..N Message. Em Match, Challenge, Follow e UserBlock, preservar os dois papéis de usuário. EventParticipant e GroupMember representam participações, não herança.

### 4.2 Não desenhar como FK declarada

| Campos/referências lógicas | Interpretação |
|---|---|
| ActivityFeedPost.activity_id; Story.activity_id; SegmentEffort.activityId | Atividade de origem |
| TerritoryCell.ownerId; Segment.bestUserId; Challenge.winner_id; AuditLog.userId | Identificador de usuário, sem associação ORM correspondente |
| PostReport.reviewed_by; UserReport.reviewed_by; VerificationRequest.reviewed_by | Revisor administrativo |
| User.cpfHash ↔ BannedCpf.cpfHash | Comparação de hashes por regra da aplicação |
| mentioned_user_ids; Message.reactions; Reward.data; Notification.data | Conteúdo/listas serializados, não FKs automáticas |

Se representar esses vínculos, usar linha tracejada com legenda “referência lógica”. TerritoryCell.cellId e BannedCpf.cpfHash são PKs próprias; não inventar id UUID nessas classes.

### 4.3 Restrições necessárias ao desenho

As UQs de campo/combinação já estão na seção 3.2. As migrations acrescentam:

- verification_requests: unicidade de user_id **somente quando status = 'pending'**.
- segment_efforts: unicidade de (segment_id, activity_id) **somente quando verified = true**.
- user_achievements: claimKey único e nullable.
- gamification_rewards: xp entre 0 e 100 por registro; (user_id, source) único. O teto diário é regra do serviço, não desse CHECK isolado.

**Ressalva de modelo:** migrations antigas de group_join_requests, subscription_transactions e segment_efforts criam IDs relacionais varchar sem todas as FKs previstas pelo ORM; refresh_tokens e gamification_rewards declaram user_id UUID com FK. Portanto, intitular o desenho **“DER baseado no código e migrations do SYNC — ba0ea43”**, sem afirmar que reproduz o banco publicado.

**Sem entidades inventadas:** missões e catálogo de conquistas são regras de código, não tabelas próprias; níveis de XP são calculados. User.level é nível esportivo. SubscriptionTransaction é legado desativado. Campo/classe existente não significa funcionalidade disponível.

## 5. Project Burndown das telas implementadas

**Usar:** telas selecionadas na seção 2 e datas reais de planejamento/aceite.

1. Definir a lista de telas do escopo, início/fim e cadência diária ou semanal.
2. Considerar pronta a tela acessível, integrada e com teste de aceite aprovado. Não contar o mesmo componente duas vezes por aparecer em rotas diferentes.
3. Registrar o trabalho restante em cada data e desenhar duas linhas: ideal e observado.

**Cálculo:** com N telas iniciais, D intervalos planejados (D > 0) e i intervalos decorridos:
- Restante ideal = máximo(0, N × (1 − i/D)).
- Restante observado = telas no escopo vigente − telas aceitas nesse escopo.
- Registrar inclusões, retiradas e reaberturas de telas sem apagar a linha de base original.

**Registro de aceite:**

| Tela | UC | Data planejada | Data real de aceite | Estado/evidência |
|---|---|---|---|---|
| Selecionar da seção 2 | UC correspondente | A informar | A informar | Teste, versão e resultado |

**Dados do gráfico:**

| Data | Restante ideal | Restante observado | Mudança de escopo |
|---|---:|---:|---|
| A informar | — | — | — |

Eixo horizontal: **datas**. Eixo vertical: **telas restantes**. Os 42 tópicos de correção não são 42 telas; os 59 arquivos também não equivalem a 59 telas aceitas.

As datas de planejamento e conclusão por tela não foram fornecidas. Preenchê-las com registros reais; não inventar uma curva. Se reconstruir o histórico depois, identificar o gráfico como retrospectivo.

---

**Material a enviar:** este arquivo + os prints selecionados e registros reais do burndown. Não é necessário compartilhar código, outros documentos técnicos, credenciais ou dados pessoais.
