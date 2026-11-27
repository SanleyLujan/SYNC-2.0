# Inventário técnico do SYNC

**Revisão:** 26/11/2026. **Base Git:** `890e867`, acrescida da árvore local inspecionada. Gerado por [atualizar-inventarios.cjs](../scripts/atualizar-inventarios.cjs).

Extração estática por AST TypeScript. O estado funcional está na [matriz de requisitos](../IMPLEMENTACOES_REQUISITOS.md); contagens de arquivos e rotas não representam percentuais de entrega. Nenhum banco ou servidor remoto é acessado pelo gerador.

## Critério de contagem

- **59 arquivos de telas** e **73 registros de navegação**, incluindo reutilizações e navegadores.
- **28 controllers**, **27 montados** por 28 módulos locais alcançados a partir de AppModule; **174 decorators HTTP** montados. Um decorator pode declarar mais de um caminho.
- **40 classes TypeORM**, **18 migrations** e **53 arquivos de testes**.
- TypeScript/TSX: **427 de 448 arquivos de código (95,3%)** e **94,3% dos bytes**. Medição dos arquivos versionados em backend/mobile, incluindo testes/scripts/SQL; exclui dependências, builds, documentação e JSON.

| Extensão | Arquivos | Bytes |
|---|---:|---:|
| .cjs | 11 | 99075 |
| .js | 7 | 15343 |
| .sql | 3 | 17232 |
| .ts | 306 | 927370 |
| .tsx | 121 | 1236941 |

## API REST

Prefixos abaixo vêm dos controllers. Não acrescentar outro /api. Guards de método e verificações de propriedade, bloqueio, conta ativa, token de live e administração também estão nos handlers e serviços.

### AchievementsController

Fonte: [backend/src/achievements/achievements.controller.ts](../backend/src/achievements/achievements.controller.ts). **Módulo montado**. Guards de classe: JwtAuthGuard.

| Método | Caminho | Handler |
|---|---|---|
| GET | `/api/achievements` | `getUserAchievements` |
| GET | `/api/achievements/check` | `checkAndUnlock` |
| GET | `/api/achievements/xp` | `getUserXP` |

### ActivitiesController

Fonte: [backend/src/activities/activities.controller.ts](../backend/src/activities/activities.controller.ts). **Módulo montado**. Guards de classe: Por método/serviço.

| Método | Caminho | Handler |
|---|---|---|
| GET | `/api/activities/live/:token` | `getLive` |
| POST | `/api/activities/start` | `start` |
| POST | `/api/activities/:id/points` | `addPoint` |
| POST | `/api/activities/:id/points/batch` | `addPointsBatch` |
| PUT | `/api/activities/:id/pause` | `pause` |
| PUT | `/api/activities/:id/resume` | `resume` |
| PUT | `/api/activities/:id/finish` | `finish` |
| POST | `/api/activities/:id/share` | `share` |
| DELETE | `/api/activities/:id/share` | `revokeShare` |
| GET | `/api/activities/history` | `getHistory` |
| GET | `/api/activities/records` | `getRecords` |
| GET | `/api/activities/:id` | `getDetail` |
| POST | `/api/activities/:id/comments` | `comment` |
| GET | `/api/activities/:id/comments` | `comments` |
| DELETE | `/api/activities/comments/:commentId` | `deleteComment` |
| POST | `/api/activities/comments/:commentId/reactions` | `reactComment` |
| GET | `/api/activities/comments/:commentId/reactions` | `listReactions` |
| POST | `/api/activities/:id/kudos` | `kudos` |
| GET | `/api/activities/:id/kudos` | `kudosCount` |
| POST | `/api/activities/:id/rating` | `rate` |
| GET | `/api/activities/:id/rating` | `getRating` |
| POST | `/api/activities/live/:token/cheer` | `cheer` |
| GET | `/api/activities/compare/:a1/:a2` | `compare` |
| POST | `/api/activities/:id/photo` | `addPhoto` |
| GET | `/api/activities/heatmap/nearby` | `heatmap` |
| GET | `/api/activities/:id/export.gpx` | `exportGpx` |

### ActivityFeedController

Fonte: [backend/src/activity-feed/activity-feed.controller.ts](../backend/src/activity-feed/activity-feed.controller.ts). **Módulo montado**. Guards de classe: Por método/serviço.

| Método | Caminho | Handler |
|---|---|---|
| GET | `/api/feed` | `feed` |
| GET | `/api/feed/user/:userId` | `userPosts` |
| POST | `/api/feed` | `create` |
| POST | `/api/feed/:id/like` | `like` |
| POST | `/api/feed/:id/report` | `report` |
| DELETE | `/api/feed/:id/like` | `unlike` |
| POST | `/api/feed/liked-ids` | `likedIds` |
| GET | `/api/feed/:id/comments` | `getComments` |
| POST | `/api/feed/:id/comments` | `addComment` |
| POST | `/api/feed/:id/comments/:commentId/reactions` | `reactToComment` |
| DELETE | `/api/feed/:id/comments/:commentId` | `deleteComment` |
| DELETE | `/api/feed/:id` | `remove` |

### AdminController

Fonte: [backend/src/admin/admin.controller.ts](../backend/src/admin/admin.controller.ts). **Módulo montado**. Guards de classe: JwtAuthGuard.

| Método | Caminho | Handler |
|---|---|---|
| GET | `/api/admin/dashboard` | `dashboard` |
| GET | `/api/admin/moderation` | `moderation` |
| PUT | `/api/admin/user-reports/:id` | `reviewUserReport` |
| PUT | `/api/admin/post-reports/:id` | `reviewPostReport` |
| PUT | `/api/admin/verifications/:id` | `reviewVerification` |
| GET | `/api/admin/reports` | `reportsSummary` |

### AuthController

Fonte: [backend/src/auth/auth.controller.ts](../backend/src/auth/auth.controller.ts). **Módulo montado**. Guards de classe: Por método/serviço.

| Método | Caminho | Handler |
|---|---|---|
| POST | `/api/auth/register` | `register` |
| POST | `/api/auth/login` | `login` |
| POST | `/api/auth/forgot-password` | `forgotPassword` |
| POST | `/api/auth/reset-password` | `resetPassword` |
| POST | `/api/auth/verify-email` | `verifyEmail` |
| POST | `/api/auth/verify-email-code` | `verifyEmailCode` |
| POST | `/api/auth/request-verification` | `requestVerification` |
| POST | `/api/auth/resend-verification` | `resendVerification` |
| POST | `/api/auth/change-password` | `changePassword` |
| POST | `/api/auth/google` | `google` |
| POST | `/api/auth/refresh` | `refreshTokens` |
| POST | `/api/auth/logout` | `logout` |
| GET | `/api/auth/sessions` | `sessions` |
| DELETE | `/api/auth/sessions/:familyId` | `revokeSession` |

### ChallengesController

Fonte: [backend/src/challenges/challenges.controller.ts](../backend/src/challenges/challenges.controller.ts). **Módulo montado**. Guards de classe: JwtAuthGuard.

| Método | Caminho | Handler |
|---|---|---|
| POST | `/api/challenges` | `create` |
| GET | `/api/challenges` | `list` |
| PATCH | `/api/challenges/:id/respond` | `respond` |
| PATCH | `/api/challenges/:id/complete` | `complete` |
| GET | `/api/challenges/peers` | `peers` |

### ChatController

Fonte: [backend/src/chat/chat.controller.ts](../backend/src/chat/chat.controller.ts). **Módulo montado**. Guards de classe: JwtAuthGuard.

| Método | Caminho | Handler |
|---|---|---|
| GET | `/api/chat/:matchId/presence` | `getPresence` |
| GET | `/api/chat/conversations` | `getConversations` |
| GET | `/api/chat/:matchId/messages` | `getMessages` |
| POST | `/api/chat/messages` | `sendMessage` |
| PUT | `/api/chat/:matchId/read` | `markAsRead` |

### CoachController

Fonte: [backend/src/coach/coach.controller.ts](../backend/src/coach/coach.controller.ts). **Módulo montado**. Guards de classe: JwtAuthGuard.

| Método | Caminho | Handler |
|---|---|---|
| GET | `/api/coach/insights` | `insights` |

### SeedController

Fonte: [backend/src/common/seed/seed.controller.ts](../backend/src/common/seed/seed.controller.ts). **Módulo montado**. Guards de classe: Por método/serviço.

| Método | Caminho | Handler |
|---|---|---|
| GET | `/api/admin/seed-status` | `status` |
| POST | `/api/admin/seed-demo` | `seed` |

### EventsController

Fonte: [backend/src/events/events.controller.ts](../backend/src/events/events.controller.ts). **Módulo montado**. Guards de classe: JwtAuthGuard.

| Método | Caminho | Handler |
|---|---|---|
| POST | `/api/events` | `create` |
| POST | `/api/events/flash` | `createFlash` |
| GET | `/api/events/nearby` | `findNearby` |
| GET | `/api/events/my` | `getMyEvents` |
| GET | `/api/events/:id` | `findById` |
| POST | `/api/events/:id/join` | `join` |
| DELETE | `/api/events/:id/leave` | `leave` |
| DELETE | `/api/events/:id` | `deleteEvent` |
| POST | `/api/events/:id/comments` | `addComment` |
| GET | `/api/events/:id/comments` | `getComments` |
| DELETE | `/api/events/comments/:commentId` | `deleteComment` |

### FeedbackController

Fonte: [backend/src/feedback/feedback.controller.ts](../backend/src/feedback/feedback.controller.ts). **Módulo montado**. Guards de classe: Por método/serviço.

| Método | Caminho | Handler |
|---|---|---|
| POST | `/api/feedback` | `submit` |
| GET | `/api/feedback/mine` | `mine` |
| GET | `/api/feedback/support/tickets` | `supportTickets` |

### FollowsController

Fonte: [backend/src/follows/follows.controller.ts](../backend/src/follows/follows.controller.ts). **Módulo montado**. Guards de classe: JwtAuthGuard.

| Método | Caminho | Handler |
|---|---|---|
| POST | `/api/follows/:userId` | `follow` |
| DELETE | `/api/follows/:userId` | `unfollow` |
| GET | `/api/follows/:userId/status` | `status` |
| GET | `/api/follows/me/following` | `myFollowing` |
| GET | `/api/follows/me/followers` | `myFollowers` |
| GET | `/api/follows/me/counts` | `counts` |

### GamificationController

Fonte: [backend/src/gamification/gamification.module.ts](../backend/src/gamification/gamification.module.ts). **Módulo montado**. Guards de classe: JwtAuthGuard.

| Método | Caminho | Handler |
|---|---|---|
| GET | `/api/gamification/me` | `summary` |

### GroupsController

Fonte: [backend/src/groups/groups.controller.ts](../backend/src/groups/groups.controller.ts). **Módulo montado**. Guards de classe: Por método/serviço.

| Método | Caminho | Handler |
|---|---|---|
| GET | `/api/groups/public` | `publicGroups` |
| GET | `/api/groups/ranking` | `ranking` |
| POST | `/api/groups` | `create` |
| GET | `/api/groups/me` | `mine` |
| GET | `/api/groups/:id` | `detail` |
| GET | `/api/groups/:id/members` | `members` |
| POST | `/api/groups/:id/join` | `join` |
| POST | `/api/groups/:id/requests` | `requestJoin` |
| GET | `/api/groups/:id/requests` | `requests` |
| POST | `/api/groups/:id/requests/:requestId/approve` | `approveRequest` |
| POST | `/api/groups/:id/requests/:requestId/reject` | `rejectRequest` |
| DELETE | `/api/groups/:id/members/:memberId` | `removeMember` |
| POST | `/api/groups/:id/leave` | `leave` |
| DELETE | `/api/groups/:id` | `remove` |

### HealthController

Fonte: [backend/src/health.controller.ts](../backend/src/health.controller.ts). **Módulo montado**. Guards de classe: Por método/serviço.

| Método | Caminho | Handler |
|---|---|---|
| GET | `/` | `root` |
| GET | `/health` | `health` |
| GET | `/api/health` | `apiHealth` |

### MatchingController

Fonte: [backend/src/matching/matching.controller.ts](../backend/src/matching/matching.controller.ts). **Módulo montado**. Guards de classe: JwtAuthGuard.

| Método | Caminho | Handler |
|---|---|---|
| GET | `/api/matching/discover` | `discover` |
| POST | `/api/matching/swipe` | `swipe` |
| GET | `/api/matching/matches` | `getMatches` |
| GET | `/api/matching/new-count` | `getNewMatchCount` |
| GET | `/api/matching/likes-received` | `getLikesReceived` |
| GET | `/api/matching/likes-received/count` | `getLikesReceivedCount` |

### MediaController

Fonte: [backend/src/media/media.controller.ts](../backend/src/media/media.controller.ts). **Módulo montado**. Guards de classe: JwtAuthGuard.

| Método | Caminho | Handler |
|---|---|---|
| POST | `/api/media/upload` | `upload` |

### NotificationsController

Fonte: [backend/src/notifications/notifications.controller.ts](../backend/src/notifications/notifications.controller.ts). **Módulo montado**. Guards de classe: JwtAuthGuard.

| Método | Caminho | Handler |
|---|---|---|
| POST | `/api/notifications/push-token` | `registerPushToken` |
| DELETE | `/api/notifications/push-token` | `removePushToken` |
| POST | `/api/notifications/test-push` | `testPush` |
| GET | `/api/notifications/preferences` | `getPreferences` |
| PUT | `/api/notifications/preferences` | `updatePreferences` |
| GET | `/api/notifications` | `getNotifications` |
| GET | `/api/notifications/unread-count` | `getUnreadCount` |
| PUT | `/api/notifications/read-all` | `markAllAsRead` |
| PUT | `/api/notifications/:id/read` | `markAsRead` |

### PlacesController

Fonte: [backend/src/places/places.module.ts](../backend/src/places/places.module.ts). **Módulo montado**. Guards de classe: JwtAuthGuard.

| Método | Caminho | Handler |
|---|---|---|
| GET | `/api/places/gyms/nearby` | `nearby` |

### RankingController

Fonte: [backend/src/ranking/ranking.controller.ts](../backend/src/ranking/ranking.controller.ts). **Módulo montado**. Guards de classe: JwtAuthGuard.

| Método | Caminho | Handler |
|---|---|---|
| GET | `/api/ranking/monthly` | `getMonthlyRanking` |
| GET | `/api/ranking/weekly` | `getWeeklyRanking` |
| GET | `/api/ranking/friends` | `getFriendsRanking` |

### SegmentsController

Fonte: [backend/src/segments/segments.controller.ts](../backend/src/segments/segments.controller.ts). **Módulo montado**. Guards de classe: Por método/serviço.

| Método | Caminho | Handler |
|---|---|---|
| GET | `/api/segments/me/koms` | `myKoms` |
| GET | `/api/segments/:id/my-efforts` | `myEfforts` |
| GET | `/api/segments/nearby` | `nearby` |
| GET | `/api/segments/trending` | `trending` |
| GET | `/api/segments/:id` | `detail` |
| POST | `/api/segments` | `create` |
| GET | `/api/segments/:id/leaderboard` | `leaderboard` |
| GET | `/api/segments/:id/leaderboard/friends` | `friendsLeaderboard` |
| POST | `/api/segments/:id/effort` | `recordEffort` |

### StatsController

Fonte: [backend/src/stats/stats.controller.ts](../backend/src/stats/stats.controller.ts). **Módulo montado**. Guards de classe: JwtAuthGuard.

| Método | Caminho | Handler |
|---|---|---|
| GET | `/api/stats` | `getUserStats` |
| GET | `/api/stats/weekly` | `getWeeklySummary` |

### StoriesController

Fonte: [backend/src/stories/stories.controller.ts](../backend/src/stories/stories.controller.ts). **Módulo montado**. Guards de classe: JwtAuthGuard.

| Método | Caminho | Handler |
|---|---|---|
| POST | `/api/stories` | `create` |
| GET | `/api/stories` | `feed` |
| GET | `/api/stories/user/:userId` | `byUser` |
| POST | `/api/stories/:id/view` | `view` |
| POST | `/api/stories/:id/like` | `like` |
| DELETE | `/api/stories/:id` | `delete` |

### SubscriptionsController

Fonte: [backend/src/subscriptions/subscriptions.controller.ts](../backend/src/subscriptions/subscriptions.controller.ts). **Legado: módulo não montado**. Guards de classe: Por método/serviço.

| Método | Caminho | Handler |
|---|---|---|
| GET | `/api/subscriptions/plans` | `plans` |
| GET | `/api/subscriptions/me` | `me` |
| POST | `/api/subscriptions/upgrade` | `upgrade` |
| POST | `/api/subscriptions/checkout` | `checkout` |
| POST | `/api/subscriptions/checkout/:id/confirm` | `confirmCheckout` |
| GET | `/api/subscriptions/history` | `history` |
| POST | `/api/subscriptions/stripe/webhook` | `stripeWebhook` |
| POST | `/api/subscriptions/stripe/checkout` | `stripeCheckout` |
| POST | `/api/subscriptions/cancel` | `cancel` |

### TerritoryController

Fonte: [backend/src/territory/territory.controller.ts](../backend/src/territory/territory.controller.ts). **Módulo montado**. Guards de classe: Por método/serviço.

| Método | Caminho | Handler |
|---|---|---|
| POST | `/api/territory/claim` | `claim` |
| GET | `/api/territory/cells` | `cells` |
| GET | `/api/territory/leaderboard` | `leaderboard` |
| GET | `/api/territory/me` | `me` |

### UsersController

Fonte: [backend/src/users/users.controller.ts](../backend/src/users/users.controller.ts). **Módulo montado**. Guards de classe: Por método/serviço.

| Método | Caminho | Handler |
|---|---|---|
| GET | `/api/users/me` | `getProfile` |
| PUT | `/api/users/me` | `updateProfile` |
| POST | `/api/users/onboarding` | `completeOnboarding` |
| POST | `/api/users/me/avatar` | `uploadAvatar` |
| POST | `/api/users/me/banner` | `uploadBanner` |
| POST | `/api/users/me/photos` | `uploadProfilePhotos` |
| PUT | `/api/users/location` | `updateLocation` |
| GET | `/api/users/search` | `searchUsers` |
| GET | `/api/users/nearby` | `nearbyUsers` |
| GET | `/api/users/blocked` | `getBlockedUsers` |
| GET | `/api/users/me/export` | `exportData` |
| DELETE | `/api/users/me` | `deleteMe` |
| GET | `/api/users/:id` | `getUserProfile` |
| POST | `/api/users/:id/block` | `blockUser` |
| DELETE | `/api/users/:id/block` | `unblockUser` |
| POST | `/api/users/:id/report` | `reportUser` |

### VerificationController

Fonte: [backend/src/verification/verification.controller.ts](../backend/src/verification/verification.controller.ts). **Módulo montado**. Guards de classe: JwtAuthGuard.

| Método | Caminho | Handler |
|---|---|---|
| GET | `/api/verification/status` | `status` |
| POST | `/api/verification/requests` | `submit` |

### WeatherController

Fonte: [backend/src/weather/weather.controller.ts](../backend/src/weather/weather.controller.ts). **Módulo montado**. Guards de classe: JwtAuthGuard.

| Método | Caminho | Handler |
|---|---|---|
| GET | `/api/weather/current` | `getCurrentWeather` |
| GET | `/api/weather/forecast` | `getForecast` |
| GET | `/api/weather/recommendation` | `getExerciseRecommendation` |

## WebSockets

- **ActivitiesGateway** — [backend/src/activities/activities.gateway.ts](../backend/src/activities/activities.gateway.ts). Eventos recebidos: `joinActivity`, `point`, `finishActivity`.
- **ChatGateway** — [backend/src/chat/chat.gateway.ts](../backend/src/chat/chat.gateway.ts). Eventos recebidos: `presenceHeartbeat`, `leaveChat`, `joinChat`, `sendMessage`, `markRead`, `typing`, `reactMessage`.

Namespaces /tracking e /chat. Chat inclui heartbeat de presença com expiração de 45 segundos; o endpoint de presença é restrito a matches válidos e sem bloqueio. Live exige token de compartilhamento para o observador.

## Telas e pontos de entrada

| Arquivo de tela | Registro/ponto de entrada identificado |
|---|---|
| [mobile/src/screens/Auth/LoginScreen.tsx](../mobile/src/screens/Auth/LoginScreen.tsx) | AuthNavigator.tsx: Login |
| [mobile/src/screens/Auth/RegisterScreen.tsx](../mobile/src/screens/Auth/RegisterScreen.tsx) | AuthNavigator.tsx: Register |
| [mobile/src/screens/Auth/ResetPasswordScreen.tsx](../mobile/src/screens/Auth/ResetPasswordScreen.tsx) | Ramo de redefinição por link em mobile/App.tsx |
| [mobile/src/screens/Auth/SplashScreen.tsx](../mobile/src/screens/Auth/SplashScreen.tsx) | AuthNavigator.tsx: Splash |
| [mobile/src/screens/Auth/StravaLandingWeb.tsx](../mobile/src/screens/Auth/StravaLandingWeb.tsx) | Componente de apresentação usado por WelcomeScreen na web |
| [mobile/src/screens/Auth/VerifyEmailCodeScreen.tsx](../mobile/src/screens/Auth/VerifyEmailCodeScreen.tsx) | AuthNavigator.tsx: VerifyEmailCode |
| [mobile/src/screens/Auth/VerifyEmailScreen.tsx](../mobile/src/screens/Auth/VerifyEmailScreen.tsx) | Ramo de confirmação legada em mobile/App.tsx |
| [mobile/src/screens/Auth/WelcomeScreen.tsx](../mobile/src/screens/Auth/WelcomeScreen.tsx) | AuthNavigator.tsx: Welcome |
| [mobile/src/screens/Challenges/ChallengesScreen.tsx](../mobile/src/screens/Challenges/ChallengesScreen.tsx) | ProfileStack.tsx: Challenges |
| [mobile/src/screens/Chat/ChatRoomScreen.tsx](../mobile/src/screens/Chat/ChatRoomScreen.tsx) | ChatStack.tsx: ChatRoom |
| [mobile/src/screens/Chat/ConversationListScreen.tsx](../mobile/src/screens/Chat/ConversationListScreen.tsx) | ChatStack.tsx: ConversationList |
| [mobile/src/screens/Events/CreateEventScreen.tsx](../mobile/src/screens/Events/CreateEventScreen.tsx) | MapStack.tsx: CreateEvent |
| [mobile/src/screens/Events/EventDetailScreen.tsx](../mobile/src/screens/Events/EventDetailScreen.tsx) | MapStack.tsx: EventDetail |
| [mobile/src/screens/Events/MyEventsScreen.tsx](../mobile/src/screens/Events/MyEventsScreen.tsx) | MapStack.tsx: MyEvents |
| [mobile/src/screens/Feed/CommentsScreen.tsx](../mobile/src/screens/Feed/CommentsScreen.tsx) | FeedStack.tsx: Comments; ProfileStack.tsx: Comments |
| [mobile/src/screens/Feed/FeedScreen.tsx](../mobile/src/screens/Feed/FeedScreen.tsx) | FeedStack.tsx: FeedMain; ProfileStack.tsx: Feed |
| [mobile/src/screens/Feed/UserSearchScreen.tsx](../mobile/src/screens/Feed/UserSearchScreen.tsx) | FeedStack.tsx: UserSearch; ProfileStack.tsx: UserSearch |
| [mobile/src/screens/Groups/GroupDetailScreen.tsx](../mobile/src/screens/Groups/GroupDetailScreen.tsx) | GroupsStack.tsx: GroupDetail |
| [mobile/src/screens/Groups/GroupsScreen.tsx](../mobile/src/screens/Groups/GroupsScreen.tsx) | GroupsStack.tsx: GroupsHome; ProfileStack.tsx: Groups |
| [mobile/src/screens/Home/DiscoveryScreen.tsx](../mobile/src/screens/Home/DiscoveryScreen.tsx) | HomeStack.tsx: Discovery |
| [mobile/src/screens/Home/LikesReceivedScreen.tsx](../mobile/src/screens/Home/LikesReceivedScreen.tsx) | HomeStack.tsx: LikesReceived |
| [mobile/src/screens/Home/MatchScreen.tsx](../mobile/src/screens/Home/MatchScreen.tsx) | HomeStack.tsx: MatchScreen |
| [mobile/src/screens/Legal/HelpScreen.tsx](../mobile/src/screens/Legal/HelpScreen.tsx) | ProfileStack.tsx: Help |
| [mobile/src/screens/Legal/PrivacyScreen.tsx](../mobile/src/screens/Legal/PrivacyScreen.tsx) | AuthNavigator.tsx: Privacy; ProfileStack.tsx: Privacy |
| [mobile/src/screens/Legal/TermsScreen.tsx](../mobile/src/screens/Legal/TermsScreen.tsx) | AuthNavigator.tsx: Terms; ProfileStack.tsx: Terms |
| [mobile/src/screens/Live/LiveViewScreen.tsx](../mobile/src/screens/Live/LiveViewScreen.tsx) | Link autorizado /live/:token em mobile/App.tsx |
| [mobile/src/screens/Map/MapMainScreen.tsx](../mobile/src/screens/Map/MapMainScreen.tsx) | MapStack.tsx: MapMain |
| [mobile/src/screens/Map/TerritoryScreen.tsx](../mobile/src/screens/Map/TerritoryScreen.tsx) | MapStack.tsx: Territory |
| [mobile/src/screens/Notifications/NotificationsScreen.tsx](../mobile/src/screens/Notifications/NotificationsScreen.tsx) | FeedStack.tsx: Notifications; ProfileStack.tsx: Notifications |
| [mobile/src/screens/Onboarding/AvailabilityScreen.tsx](../mobile/src/screens/Onboarding/AvailabilityScreen.tsx) | OnboardingNavigator.tsx: Availability |
| [mobile/src/screens/Onboarding/HobbiesScreen.tsx](../mobile/src/screens/Onboarding/HobbiesScreen.tsx) | OnboardingNavigator.tsx: Hobbies |
| [mobile/src/screens/Onboarding/LevelScreen.tsx](../mobile/src/screens/Onboarding/LevelScreen.tsx) | OnboardingNavigator.tsx: Level |
| [mobile/src/screens/Onboarding/LocationScreen.tsx](../mobile/src/screens/Onboarding/LocationScreen.tsx) | OnboardingNavigator.tsx: Location |
| [mobile/src/screens/Onboarding/ObjectivesScreen.tsx](../mobile/src/screens/Onboarding/ObjectivesScreen.tsx) | OnboardingNavigator.tsx: Objectives |
| [mobile/src/screens/Onboarding/PhotosScreen.tsx](../mobile/src/screens/Onboarding/PhotosScreen.tsx) | OnboardingNavigator.tsx: Photos |
| [mobile/src/screens/Onboarding/SportsScreen.tsx](../mobile/src/screens/Onboarding/SportsScreen.tsx) | OnboardingNavigator.tsx: Sports |
| [mobile/src/screens/Profile/AchievementsScreen.tsx](../mobile/src/screens/Profile/AchievementsScreen.tsx) | ProfileStack.tsx: Achievements |
| [mobile/src/screens/Profile/BlockedUsersScreen.tsx](../mobile/src/screens/Profile/BlockedUsersScreen.tsx) | ProfileStack.tsx: BlockedUsers |
| [mobile/src/screens/Profile/EditProfileScreen.tsx](../mobile/src/screens/Profile/EditProfileScreen.tsx) | ProfileStack.tsx: EditProfile |
| [mobile/src/screens/Profile/MyProfileScreen.tsx](../mobile/src/screens/Profile/MyProfileScreen.tsx) | ProfileStack.tsx: MyProfile |
| [mobile/src/screens/Profile/StatsScreen.tsx](../mobile/src/screens/Profile/StatsScreen.tsx) | ProfileStack.tsx: Stats |
| [mobile/src/screens/Profile/UserProfileScreen.tsx](../mobile/src/screens/Profile/UserProfileScreen.tsx) | ChatStack.tsx: UserProfile; FeedStack.tsx: UserProfile; HomeStack.tsx: UserProfile; ProfileStack.tsx: UserProfile |
| [mobile/src/screens/Ranking/RankingScreen.tsx](../mobile/src/screens/Ranking/RankingScreen.tsx) | ProfileStack.tsx: Ranking |
| [mobile/src/screens/Segments/SegmentDetailScreen.tsx](../mobile/src/screens/Segments/SegmentDetailScreen.tsx) | ProfileStack.tsx: SegmentDetail |
| [mobile/src/screens/Segments/SegmentsListScreen.tsx](../mobile/src/screens/Segments/SegmentsListScreen.tsx) | ProfileStack.tsx: SegmentsList |
| [mobile/src/screens/Settings/AccessibilityScreen.tsx](../mobile/src/screens/Settings/AccessibilityScreen.tsx) | ProfileStack.tsx: Accessibility |
| [mobile/src/screens/Settings/AdminPanelScreen.tsx](../mobile/src/screens/Settings/AdminPanelScreen.tsx) | ProfileStack.tsx: AdminPanel |
| [mobile/src/screens/Settings/ProfileVerificationScreen.tsx](../mobile/src/screens/Settings/ProfileVerificationScreen.tsx) | ProfileStack.tsx: ProfileVerification |
| [mobile/src/screens/Settings/SafetyCenterScreen.tsx](../mobile/src/screens/Settings/SafetyCenterScreen.tsx) | ProfileStack.tsx: SafetyCenter |
| [mobile/src/screens/Settings/SettingsScreen.tsx](../mobile/src/screens/Settings/SettingsScreen.tsx) | ProfileStack.tsx: Settings |
| [mobile/src/screens/Settings/SupportTicketsScreen.tsx](../mobile/src/screens/Settings/SupportTicketsScreen.tsx) | ProfileStack.tsx: SupportTickets |
| [mobile/src/screens/Stats/StatsDashboardScreen.tsx](../mobile/src/screens/Stats/StatsDashboardScreen.tsx) | ProfileStack.tsx: StatsDashboard |
| [mobile/src/screens/Stories/CreateStoryScreen.tsx](../mobile/src/screens/Stories/CreateStoryScreen.tsx) | Código sem entrada na navegação ativa; fora do escopo funcional entregue |
| [mobile/src/screens/Stories/StoryViewerScreen.tsx](../mobile/src/screens/Stories/StoryViewerScreen.tsx) | Código sem entrada na navegação ativa; fora do escopo funcional entregue |
| [mobile/src/screens/Tracking/ActiveTrackingScreen.tsx](../mobile/src/screens/Tracking/ActiveTrackingScreen.tsx) | TrackingStack.tsx: ActiveTracking |
| [mobile/src/screens/Tracking/ActivityHistoryScreen.tsx](../mobile/src/screens/Tracking/ActivityHistoryScreen.tsx) | TrackingStack.tsx: ActivityHistory |
| [mobile/src/screens/Tracking/ActivitySummaryScreen.tsx](../mobile/src/screens/Tracking/ActivitySummaryScreen.tsx) | TrackingStack.tsx: ActivitySummary |
| [mobile/src/screens/Tracking/TrackingMainScreen.tsx](../mobile/src/screens/Tracking/TrackingMainScreen.tsx) | TrackingStack.tsx: TrackingMain |
| [mobile/src/screens/Training/TrainingPlanScreen.tsx](../mobile/src/screens/Training/TrainingPlanScreen.tsx) | ProfileStack.tsx: Training |

## Migrations

- [backend/src/migrations/1781200000000-AddPromptsAndTerritory.ts](../backend/src/migrations/1781200000000-AddPromptsAndTerritory.ts)
- [backend/src/migrations/1781300000000-AddCpfBanList.ts](../backend/src/migrations/1781300000000-AddCpfBanList.ts)
- [backend/src/migrations/1781400000000-AddSegmentEfforts.ts](../backend/src/migrations/1781400000000-AddSegmentEfforts.ts)
- [backend/src/migrations/1781500000000-AddMessageReactions.ts](../backend/src/migrations/1781500000000-AddMessageReactions.ts)
- [backend/src/migrations/1781600000000-AddEmailVerification.ts](../backend/src/migrations/1781600000000-AddEmailVerification.ts)
- [backend/src/migrations/1781700000000-AddEmailVerificationAttempts.ts](../backend/src/migrations/1781700000000-AddEmailVerificationAttempts.ts)
- [backend/src/migrations/1781800000000-HardenSupabasePublicSchema.ts](../backend/src/migrations/1781800000000-HardenSupabasePublicSchema.ts)
- [backend/src/migrations/1781900000000-AddRequirementSupportTables.ts](../backend/src/migrations/1781900000000-AddRequirementSupportTables.ts)
- [backend/src/migrations/1782000000000-MakeLocationPrivateByDefault.ts](../backend/src/migrations/1782000000000-MakeLocationPrivateByDefault.ts)
- [backend/src/migrations/1782100000000-AddRefreshTokens.ts](../backend/src/migrations/1782100000000-AddRefreshTokens.ts)
- [backend/src/migrations/1782200000000-AddActivityPauseTiming.ts](../backend/src/migrations/1782200000000-AddActivityPauseTiming.ts)
- [backend/src/migrations/1782300000000-AddActivityGoalsAndMetrics.ts](../backend/src/migrations/1782300000000-AddActivityGoalsAndMetrics.ts)
- [backend/src/migrations/1782400000000-AddUserPreferencesAndAdmin.ts](../backend/src/migrations/1782400000000-AddUserPreferencesAndAdmin.ts)
- [backend/src/migrations/1782500000000-AddModerationAndVerification.ts](../backend/src/migrations/1782500000000-AddModerationAndVerification.ts)
- [backend/src/migrations/1788900000000-Gamification.ts](../backend/src/migrations/1788900000000-Gamification.ts)
- [backend/src/migrations/1789000000000-CompleteRedTopics.ts](../backend/src/migrations/1789000000000-CompleteRedTopics.ts)
- [backend/src/migrations/1789800000000-AddGoogleSubject.ts](../backend/src/migrations/1789800000000-AddGoogleSubject.ts)
- [backend/src/migrations/1790553600000-RetainInactiveAccountsAndLikeDecisions.ts](../backend/src/migrations/1790553600000-RetainInactiveAccountsAndLikeDecisions.ts)

Migrations incrementais evoluem uma base existente. Para banco novo, seguir [provisionamento](../DOCUMENTACAO.md#operacao-e-recuperacao). Presença da migration no Git não é um relatório de execução remota.

## Regeneração

Na raiz do repositório, após instalar as dependências do backend:

```bash
node scripts/atualizar-inventarios.cjs
```

O script atualiza este inventário e o [modelo de dados](MODELO_DADOS.md). Revise o diff antes de publicar.
