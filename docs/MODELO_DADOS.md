# Modelo de dados do SYNC

**Revisão:** 26/11/2026. **Base Git:** `890e867`, acrescida da árvore local inspecionada. Extração das **40 classes TypeORM** por [atualizar-inventarios.cjs](../scripts/atualizar-inventarios.cjs).

## Como interpretar

Classe e tabela são identificadas separadamente. Tipos TypeScript, tipos físicos e opções dos decorators estão preservados. PKs/FKs/índices adicionais das [migrations](INVENTARIO_TECNICO.md#migrations) completam o modelo; a extração não consulta o schema de produção.

Campos JSON/arrays não criam entidades próprias. Campos *_id sem relação declarada não comprovam FK física. `select: false` restringe a seleção padrão, sem criptografar o valor. `inactiveAt` participa da retenção de conteúdo de contas desativadas; não é uma data de exclusão física automática.

Stories e assinaturas são código fora do fluxo entregue, preservado no modelo ORM. Missões usam o ledger gamification_rewards; o catálogo de conquistas é código e seus desbloqueios ficam em user_achievements. Metas são campos de activities. Não criar tabelas fictícias para esses catálogos.

## Visão das tabelas

| Classe | Tabela | Fonte |
|---|---|---|
| UserAchievement | user_achievements | [backend/src/achievements/entities/achievement.entity.ts](../backend/src/achievements/entities/achievement.entity.ts) |
| ActivityComment | activity_comments | [backend/src/activities/entities/activity-comment.entity.ts](../backend/src/activities/entities/activity-comment.entity.ts) |
| ActivityKudos | activity_kudos | [backend/src/activities/entities/activity-kudos.entity.ts](../backend/src/activities/entities/activity-kudos.entity.ts) |
| ActivityPoint | activity_points | [backend/src/activities/entities/activity-point.entity.ts](../backend/src/activities/entities/activity-point.entity.ts) |
| ActivityRating | activity_ratings | [backend/src/activities/entities/activity-rating.entity.ts](../backend/src/activities/entities/activity-rating.entity.ts) |
| Activity | activities | [backend/src/activities/entities/activity.entity.ts](../backend/src/activities/entities/activity.entity.ts) |
| CommentReaction | comment_reactions | [backend/src/activities/entities/comment-reaction.entity.ts](../backend/src/activities/entities/comment-reaction.entity.ts) |
| ActivityFeedPost | activity_feed_posts | [backend/src/activity-feed/activity-feed.entity.ts](../backend/src/activity-feed/activity-feed.entity.ts) |
| FeedCommentReaction | feed_comment_reactions | [backend/src/activity-feed/feed-comment-reaction.entity.ts](../backend/src/activity-feed/feed-comment-reaction.entity.ts) |
| FeedComment | feed_comments | [backend/src/activity-feed/feed-comment.entity.ts](../backend/src/activity-feed/feed-comment.entity.ts) |
| FeedLike | feed_likes | [backend/src/activity-feed/feed-like.entity.ts](../backend/src/activity-feed/feed-like.entity.ts) |
| PostReport | post_reports | [backend/src/activity-feed/post-report.entity.ts](../backend/src/activity-feed/post-report.entity.ts) |
| RefreshToken | refresh_tokens | [backend/src/auth/entities/refresh-token.entity.ts](../backend/src/auth/entities/refresh-token.entity.ts) |
| Challenge | challenges | [backend/src/challenges/entities/challenge.entity.ts](../backend/src/challenges/entities/challenge.entity.ts) |
| Message | messages | [backend/src/chat/entities/message.entity.ts](../backend/src/chat/entities/message.entity.ts) |
| AuditLog | audit_logs | [backend/src/common/security/audit-log.entity.ts](../backend/src/common/security/audit-log.entity.ts) |
| EventComment | event_comments | [backend/src/events/entities/event-comment.entity.ts](../backend/src/events/entities/event-comment.entity.ts) |
| EventParticipant | event_participants | [backend/src/events/entities/event-participant.entity.ts](../backend/src/events/entities/event-participant.entity.ts) |
| Event | events | [backend/src/events/entities/event.entity.ts](../backend/src/events/entities/event.entity.ts) |
| Feedback | feedback | [backend/src/feedback/feedback.entity.ts](../backend/src/feedback/feedback.entity.ts) |
| Follow | follows | [backend/src/follows/follow.entity.ts](../backend/src/follows/follow.entity.ts) |
| Reward | gamification_rewards | [backend/src/gamification/reward.entity.ts](../backend/src/gamification/reward.entity.ts) |
| GroupJoinRequest | group_join_requests | [backend/src/groups/entities/group-join-request.entity.ts](../backend/src/groups/entities/group-join-request.entity.ts) |
| GroupMember | group_members | [backend/src/groups/entities/group-member.entity.ts](../backend/src/groups/entities/group-member.entity.ts) |
| Group | groups | [backend/src/groups/entities/group.entity.ts](../backend/src/groups/entities/group.entity.ts) |
| Like | likes | [backend/src/matching/entities/like.entity.ts](../backend/src/matching/entities/like.entity.ts) |
| Match | matches | [backend/src/matching/entities/match.entity.ts](../backend/src/matching/entities/match.entity.ts) |
| Notification | notifications | [backend/src/notifications/entities/notification.entity.ts](../backend/src/notifications/entities/notification.entity.ts) |
| PushToken | push_tokens | [backend/src/notifications/entities/push-token.entity.ts](../backend/src/notifications/entities/push-token.entity.ts) |
| SegmentEffort | segment_efforts | [backend/src/segments/segment-effort.entity.ts](../backend/src/segments/segment-effort.entity.ts) |
| Segment | segments | [backend/src/segments/segment.entity.ts](../backend/src/segments/segment.entity.ts) |
| StoryView | story_views | [backend/src/stories/entities/story-view.entity.ts](../backend/src/stories/entities/story-view.entity.ts) |
| Story | stories | [backend/src/stories/entities/story.entity.ts](../backend/src/stories/entities/story.entity.ts) |
| SubscriptionTransaction | subscription_transactions | [backend/src/subscriptions/subscription-transaction.entity.ts](../backend/src/subscriptions/subscription-transaction.entity.ts) |
| TerritoryCell | territory_cells | [backend/src/territory/entities/territory-cell.entity.ts](../backend/src/territory/entities/territory-cell.entity.ts) |
| BannedCpf | banned_cpfs | [backend/src/users/entities/banned-cpf.entity.ts](../backend/src/users/entities/banned-cpf.entity.ts) |
| UserBlock | user_blocks | [backend/src/users/entities/user-block.entity.ts](../backend/src/users/entities/user-block.entity.ts) |
| UserReport | user_reports | [backend/src/users/entities/user-report.entity.ts](../backend/src/users/entities/user-report.entity.ts) |
| User | users | [backend/src/users/entities/user.entity.ts](../backend/src/users/entities/user.entity.ts) |
| VerificationRequest | verification_requests | [backend/src/verification/verification-request.entity.ts](../backend/src/verification/verification-request.entity.ts) |

## Dicionário completo

### UserAchievement — user_achievements

Fonte: [backend/src/achievements/entities/achievement.entity.ts](../backend/src/achievements/entities/achievement.entity.ts).

| Propriedade | Tipo TypeScript | Mapeamento declarado |
|---|---|---|
| `inactiveAt` | `Date &#124; null` | `@DeleteDateColumn({ nullable: true, select: false })` |
| `claimKey` | `string &#124; null` | `@Column({ type: 'varchar', length: 120, nullable: true, unique: true })` |
| `id` | `string` | `@PrimaryGeneratedColumn('uuid')` |
| `user_id` | `string` | `@Column()` |
| `user` | `User` | `@ManyToOne(() => User, { onDelete: 'CASCADE' })`<br>`@JoinColumn({ name: 'user_id' })` |
| `type` | `AchievementType` | `@Column({ type: 'varchar' })` |
| `unlockedAt` | `Date` | `@CreateDateColumn()` |

### ActivityComment — activity_comments

Fonte: [backend/src/activities/entities/activity-comment.entity.ts](../backend/src/activities/entities/activity-comment.entity.ts).

| Propriedade | Tipo TypeScript | Mapeamento declarado |
|---|---|---|
| `inactiveAt` | `Date &#124; null` | `@DeleteDateColumn({ nullable: true, select: false })` |
| `id` | `string` | `@PrimaryGeneratedColumn('uuid')` |
| `activity` | `Activity` | `@ManyToOne(() => Activity, { onDelete: 'CASCADE' })`<br>`@JoinColumn({ name: 'activity_id' })` |
| `activity_id` | `string` | `@Column()` |
| `user` | `User` | `@ManyToOne(() => User, { onDelete: 'CASCADE' })`<br>`@JoinColumn({ name: 'user_id' })` |
| `user_id` | `string` | `@Column()` |
| `content` | `string` | `@Column({ type: 'text' })` |
| `mentioned_user_ids` | `string[]` | `@Column({ type: 'simple-array', default: '' })` |
| `createdAt` | `Date` | `@CreateDateColumn()` |

### ActivityKudos — activity_kudos

Fonte: [backend/src/activities/entities/activity-kudos.entity.ts](../backend/src/activities/entities/activity-kudos.entity.ts).

Restrições de classe: `@Unique(['activity_id', 'user_id'])`.

| Propriedade | Tipo TypeScript | Mapeamento declarado |
|---|---|---|
| `inactiveAt` | `Date &#124; null` | `@DeleteDateColumn({ nullable: true, select: false })` |
| `id` | `string` | `@PrimaryGeneratedColumn('uuid')` |
| `activity` | `Activity` | `@ManyToOne(() => Activity, { onDelete: 'CASCADE' })`<br>`@JoinColumn({ name: 'activity_id' })` |
| `activity_id` | `string` | `@Column()` |
| `user` | `User` | `@ManyToOne(() => User, { onDelete: 'CASCADE' })`<br>`@JoinColumn({ name: 'user_id' })` |
| `user_id` | `string` | `@Column()` |
| `createdAt` | `Date` | `@CreateDateColumn()` |

### ActivityPoint — activity_points

Fonte: [backend/src/activities/entities/activity-point.entity.ts](../backend/src/activities/entities/activity-point.entity.ts).

| Propriedade | Tipo TypeScript | Mapeamento declarado |
|---|---|---|
| `inactiveAt` | `Date &#124; null` | `@DeleteDateColumn({ nullable: true, select: false })` |
| `id` | `string` | `@PrimaryGeneratedColumn('uuid')` |
| `activity` | `Activity` | `@ManyToOne(() => Activity, (activity) => activity.points, { onDelete: 'CASCADE' })`<br>`@JoinColumn({ name: 'activity_id' })` |
| `activity_id` | `string` | `@Column()` |
| `latitude` | `number` | `@Column({ type: 'real' })` |
| `longitude` | `number` | `@Column({ type: 'real' })` |
| `altitude` | `number` | `@Column({ type: 'real', nullable: true })` |
| `segmentStart` | `boolean` | `@Column({ default: false })` |
| `timestamp` | `Date` | `@Column()` |

### ActivityRating — activity_ratings

Fonte: [backend/src/activities/entities/activity-rating.entity.ts](../backend/src/activities/entities/activity-rating.entity.ts).

Restrições de classe: `@Unique(['activity_id', 'user_id'])`.

| Propriedade | Tipo TypeScript | Mapeamento declarado |
|---|---|---|
| `inactiveAt` | `Date &#124; null` | `@DeleteDateColumn({ nullable: true, select: false })` |
| `id` | `string` | `@PrimaryGeneratedColumn('uuid')` |
| `activity_id` | `string` | `@Column({ name: 'activity_id' })` |
| `activity` | `Activity` | `@ManyToOne(() => Activity, { onDelete: 'CASCADE' })`<br>`@JoinColumn({ name: 'activity_id' })` |
| `user_id` | `string` | `@Column({ name: 'user_id' })` |
| `user` | `User` | `@ManyToOne(() => User, { onDelete: 'CASCADE' })`<br>`@JoinColumn({ name: 'user_id' })` |
| `energy` | `number &#124; null` | `@Column({ type: 'int', nullable: true })` |
| `satisfaction` | `number &#124; null` | `@Column({ type: 'int', nullable: true })` |
| `rpe` | `number &#124; null` | `@Column({ type: 'int', nullable: true })` |
| `pain` | `number &#124; null` | `@Column({ type: 'int', nullable: true })` |
| `workoutType` | `string &#124; null` | `@Column({ type: 'varchar', length: 20, nullable: true })` |
| `weatherFelt` | `string &#124; null` | `@Column({ type: 'varchar', length: 20, nullable: true })` |
| `notes` | `string &#124; null` | `@Column({ type: 'text', nullable: true })` |
| `createdAt` | `Date` | `@CreateDateColumn()` |

### Activity — activities

Fonte: [backend/src/activities/entities/activity.entity.ts](../backend/src/activities/entities/activity.entity.ts).

| Propriedade | Tipo TypeScript | Mapeamento declarado |
|---|---|---|
| `inactiveAt` | `Date &#124; null` | `@DeleteDateColumn({ nullable: true, select: false })` |
| `segmentsOptIn` | `boolean` | `@Column({ default: false })` |
| `territoryOptIn` | `boolean` | `@Column({ default: false })` |
| `territoryProcessed` | `boolean` | `@Column({ default: false })` |
| `plannedRoute` | `Array<{ latitude: number; longitude: number }> &#124; null` | `@Column({ type: 'simple-json', nullable: true, select: false })` |
| `id` | `string` | `@PrimaryGeneratedColumn('uuid')` |
| `user` | `User` | `@ManyToOne(() => User, (user) => user.activities, { onDelete: 'CASCADE' })`<br>`@JoinColumn({ name: 'user_id' })` |
| `user_id` | `string` | `@Column()` |
| `sport` | `string` | `@Column({ length: 50 })` |
| `startTime` | `Date` | `@Column()` |
| `endTime` | `Date` | `@Column({ nullable: true })` |
| `pausedAt` | `Date &#124; null` | `@Column({ type: process.env.NODE_ENV === 'production' ? 'timestamp' : 'datetime', nullable: true })` |
| `pausedDuration` | `number` | `@Column({ type: 'integer', default: 0 })` |
| `distance` | `number` | `@Column({ type: 'real', default: 0 })` |
| `duration` | `number` | `@Column({ type: 'integer', default: 0 })` |
| `avgPace` | `number &#124; null` | `@Column({ type: 'real', nullable: true })` |
| `avgSpeed` | `number &#124; null` | `@Column({ type: 'real', nullable: true })` |
| `goalType` | `'distance' &#124; 'duration' &#124; null` | `@Column({ type: 'varchar', length: 20, nullable: true })` |
| `goalValue` | `number &#124; null` | `@Column({ type: 'integer', nullable: true })` |
| `goalReachedAt` | `Date &#124; null` | `@Column({ type: process.env.NODE_ENV === 'production' ? 'timestamp' : 'datetime', nullable: true })` |
| `calories` | `number` | `@Column({ type: 'integer', default: 0 })` |
| `elevationGain` | `number` | `@Column({ type: 'real', default: 0 })` |
| `laps` | `Array<{ number: number; time: number; distance: number }> &#124; null` | `@Column({ type: 'simple-json', nullable: true })` |
| `isCompleted` | `boolean` | `@Column({ default: false })` |
| `liveToken` | `string &#124; null` | `@Column({ type: 'varchar', nullable: true })` |
| `liveTokenExpiresAt` | `Date &#124; null` | `@Column({ type: process.env.NODE_ENV === 'production' ? 'timestamp' : 'datetime', nullable: true })` |
| `photoUrls` | `string[] &#124; null` | `@Column({ type: 'simple-array', nullable: true })` |
| `caption` | `string &#124; null` | `@Column({ type: 'text', nullable: true })` |
| `cheersCount` | `number` | `@Column({ default: 0 })` |
| `points` | `ActivityPoint[]` | `@OneToMany(() => ActivityPoint, (point) => point.activity)` |
| `createdAt` | `Date` | `@CreateDateColumn()` |

### CommentReaction — comment_reactions

Fonte: [backend/src/activities/entities/comment-reaction.entity.ts](../backend/src/activities/entities/comment-reaction.entity.ts).

Restrições de classe: `@Unique(['comment_id', 'user_id', 'emoji'])`; `@Index(['comment_id'])`.

| Propriedade | Tipo TypeScript | Mapeamento declarado |
|---|---|---|
| `inactiveAt` | `Date &#124; null` | `@DeleteDateColumn({ nullable: true, select: false })` |
| `id` | `string` | `@PrimaryGeneratedColumn('uuid')` |
| `comment` | `ActivityComment` | `@ManyToOne(() => ActivityComment, { onDelete: 'CASCADE' })`<br>`@JoinColumn({ name: 'comment_id' })` |
| `comment_id` | `string` | `@Column()` |
| `user` | `User` | `@ManyToOne(() => User, { onDelete: 'CASCADE' })`<br>`@JoinColumn({ name: 'user_id' })` |
| `user_id` | `string` | `@Column()` |
| `emoji` | `string` | `@Column({ type: 'varchar', length: 8 })` |
| `createdAt` | `Date` | `@CreateDateColumn()` |

### ActivityFeedPost — activity_feed_posts

Fonte: [backend/src/activity-feed/activity-feed.entity.ts](../backend/src/activity-feed/activity-feed.entity.ts).

Restrições de classe: `@Index(['createdAt'])`; `@Index(['user_id', 'createdAt'])`.

| Propriedade | Tipo TypeScript | Mapeamento declarado |
|---|---|---|
| `inactiveAt` | `Date &#124; null` | `@DeleteDateColumn({ nullable: true, select: false })` |
| `id` | `string` | `@PrimaryGeneratedColumn('uuid')` |
| `user_id` | `string` | `@Column({ name: 'user_id' })` |
| `user` | `User` | `@ManyToOne(() => User, { onDelete: 'CASCADE' })`<br>`@JoinColumn({ name: 'user_id' })` |
| `activity_id` | `string &#124; null` | `@Column({ name: 'activity_id', type: 'varchar', nullable: true })` |
| `caption` | `string &#124; null` | `@Column({ type: 'text', nullable: true })` |
| `photoUrl` | `string &#124; null` | `@Column({ type: 'text', nullable: true })` |
| `distanceKm` | `number` | `@Column({ type: 'float', default: 0 })` |
| `durationSeconds` | `number` | `@Column({ default: 0 })` |
| `avgPace` | `number` | `@Column({ type: 'float', default: 0 })` |
| `calories` | `number` | `@Column({ default: 0 })` |
| `sport` | `string &#124; null` | `@Column({ type: 'varchar', length: 40, nullable: true })` |
| `likesCount` | `number` | `@Column({ default: 0 })` |
| `commentsCount` | `number` | `@Column({ default: 0 })` |
| `createdAt` | `Date` | `@CreateDateColumn()` |

### FeedCommentReaction — feed_comment_reactions

Fonte: [backend/src/activity-feed/feed-comment-reaction.entity.ts](../backend/src/activity-feed/feed-comment-reaction.entity.ts).

Restrições de classe: `@Unique(['comment_id', 'user_id', 'emoji'])`.

| Propriedade | Tipo TypeScript | Mapeamento declarado |
|---|---|---|
| `inactiveAt` | `Date &#124; null` | `@DeleteDateColumn({ nullable: true, select: false })` |
| `id` | `string` | `@PrimaryGeneratedColumn('uuid')` |
| `comment_id` | `string` | `@Column()` |
| `comment` | `FeedComment` | `@ManyToOne(() => FeedComment, { onDelete: 'CASCADE' })`<br>`@JoinColumn({ name: 'comment_id' })` |
| `user_id` | `string` | `@Column()` |
| `user` | `User` | `@ManyToOne(() => User, { onDelete: 'CASCADE' })`<br>`@JoinColumn({ name: 'user_id' })` |
| `emoji` | `string` | `@Column({ type: 'varchar', length: 12 })` |
| `createdAt` | `Date` | `@CreateDateColumn()` |

### FeedComment — feed_comments

Fonte: [backend/src/activity-feed/feed-comment.entity.ts](../backend/src/activity-feed/feed-comment.entity.ts).

Restrições de classe: `@Index(['post_id', 'createdAt'])`.

| Propriedade | Tipo TypeScript | Mapeamento declarado |
|---|---|---|
| `inactiveAt` | `Date &#124; null` | `@DeleteDateColumn({ nullable: true, select: false })` |
| `id` | `string` | `@PrimaryGeneratedColumn('uuid')` |
| `post_id` | `string` | `@Column({ name: 'post_id' })` |
| `post` | `ActivityFeedPost` | `@ManyToOne(() => ActivityFeedPost, { onDelete: 'CASCADE' })`<br>`@JoinColumn({ name: 'post_id' })` |
| `user_id` | `string` | `@Column({ name: 'user_id' })` |
| `user` | `User` | `@ManyToOne(() => User, { onDelete: 'CASCADE' })`<br>`@JoinColumn({ name: 'user_id' })` |
| `text` | `string` | `@Column({ type: 'text' })` |
| `mentioned_user_ids` | `string[] &#124; null` | `@Column({ type: 'simple-json', nullable: true })` |
| `createdAt` | `Date` | `@CreateDateColumn()` |

### FeedLike — feed_likes

Fonte: [backend/src/activity-feed/feed-like.entity.ts](../backend/src/activity-feed/feed-like.entity.ts).

Restrições de classe: `@Unique(['user_id', 'post_id'])`.

| Propriedade | Tipo TypeScript | Mapeamento declarado |
|---|---|---|
| `inactiveAt` | `Date &#124; null` | `@DeleteDateColumn({ nullable: true, select: false })` |
| `id` | `string` | `@PrimaryGeneratedColumn('uuid')` |
| `user_id` | `string` | `@Column({ name: 'user_id' })` |
| `user` | `User` | `@ManyToOne(() => User, { onDelete: 'CASCADE' })`<br>`@JoinColumn({ name: 'user_id' })` |
| `post_id` | `string` | `@Column({ name: 'post_id' })` |
| `post` | `ActivityFeedPost` | `@ManyToOne(() => ActivityFeedPost, { onDelete: 'CASCADE' })`<br>`@JoinColumn({ name: 'post_id' })` |
| `createdAt` | `Date` | `@CreateDateColumn()` |

### PostReport — post_reports

Fonte: [backend/src/activity-feed/post-report.entity.ts](../backend/src/activity-feed/post-report.entity.ts).

Restrições de classe: `@Unique(['reporter_id', 'post_id'])`.

| Propriedade | Tipo TypeScript | Mapeamento declarado |
|---|---|---|
| `id` | `string` | `@PrimaryGeneratedColumn('uuid')` |
| `reporter_id` | `string` | `@Column()` |
| `reporter` | `User` | `@ManyToOne(() => User, { onDelete: 'CASCADE' })`<br>`@JoinColumn({ name: 'reporter_id' })` |
| `post_id` | `string` | `@Column()` |
| `post` | `ActivityFeedPost` | `@ManyToOne(() => ActivityFeedPost, { onDelete: 'CASCADE' })`<br>`@JoinColumn({ name: 'post_id' })` |
| `reason` | `ReportReason` | `@Column({ type: 'varchar' })` |
| `description` | `string &#124; null` | `@Column({ type: 'text', nullable: true })` |
| `status` | `ModerationStatus` | `@Column({ type: 'varchar', default: ModerationStatus.PENDING })` |
| `reviewed_by` | `string &#124; null` | `@Column({ type: 'varchar', nullable: true })` |
| `reviewedAt` | `Date &#124; null` | `@Column({ type: process.env.NODE_ENV === 'production' ? 'timestamp' : 'datetime', nullable: true })` |
| `createdAt` | `Date` | `@CreateDateColumn()` |

### RefreshToken — refresh_tokens

Fonte: [backend/src/auth/entities/refresh-token.entity.ts](../backend/src/auth/entities/refresh-token.entity.ts).

Restrições de classe: `@Index(['userId', 'familyId'])`.

| Propriedade | Tipo TypeScript | Mapeamento declarado |
|---|---|---|
| `id` | `string` | `@PrimaryGeneratedColumn('uuid')` |
| `userId` | `string` | `@Column({ name: 'user_id' })` |
| `user` | `User` | `@ManyToOne(() => User, { onDelete: 'CASCADE' })`<br>`@JoinColumn({ name: 'user_id' })` |
| `familyId` | `string` | `@Column({ length: 36 })` |
| `tokenHash` | `string` | `@Index({ unique: true })`<br>`@Column({ length: 64 })` |
| `expiresAt` | `Date` | `@Column({ type: process.env.NODE_ENV === 'production' ? 'timestamp' : 'datetime' })` |
| `used` | `boolean` | `@Column({ default: false })` |
| `revoked` | `boolean` | `@Column({ default: false })` |
| `userAgent` | `string &#124; null` | `@Column({ type: 'varchar', nullable: true, length: 200 })` |
| `ipMasked` | `string &#124; null` | `@Column({ type: 'varchar', nullable: true, length: 45 })` |
| `createdAt` | `Date` | `@CreateDateColumn()` |

### Challenge — challenges

Fonte: [backend/src/challenges/entities/challenge.entity.ts](../backend/src/challenges/entities/challenge.entity.ts).

| Propriedade | Tipo TypeScript | Mapeamento declarado |
|---|---|---|
| `inactiveAt` | `Date &#124; null` | `@DeleteDateColumn({ nullable: true, select: false })` |
| `id` | `string` | `@PrimaryGeneratedColumn('uuid')` |
| `challenger` | `User` | `@ManyToOne(() => User, { onDelete: 'CASCADE' })`<br>`@JoinColumn({ name: 'challenger_id' })` |
| `challenger_id` | `string` | `@Column()` |
| `challenged` | `User` | `@ManyToOne(() => User, { onDelete: 'CASCADE' })`<br>`@JoinColumn({ name: 'challenged_id' })` |
| `challenged_id` | `string` | `@Column()` |
| `sport` | `string` | `@Column({ type: 'varchar', length: 30 })` |
| `metric` | `string` | `@Column({ type: 'varchar', length: 20 })` |
| `target` | `number` | `@Column({ type: 'float' })` |
| `status` | `ChallengeStatus` | `@Column({ type: 'varchar', length: 20, default: 'pending' })` |
| `winner_id` | `string &#124; null` | `@Column({ type: 'varchar', nullable: true })` |
| `expiresAt` | `Date &#124; null` | `@Column({ type: process.env.NODE_ENV === 'production' ? 'timestamp' : 'datetime', nullable: true })` |
| `acceptedAt` | `Date &#124; null` | `@Column({ type: process.env.NODE_ENV === 'production' ? 'timestamp' : 'datetime', nullable: true })` |
| `ruleVersion` | `number` | `@Column({ type: 'integer', default: 1 })` |
| `createdAt` | `Date` | `@CreateDateColumn()` |

### Message — messages

Fonte: [backend/src/chat/entities/message.entity.ts](../backend/src/chat/entities/message.entity.ts).

Restrições de classe: `@Index(['match_id', 'createdAt'])`; `@Index(['match_id', 'isRead', 'sender_id'])`.

| Propriedade | Tipo TypeScript | Mapeamento declarado |
|---|---|---|
| `inactiveAt` | `Date &#124; null` | `@DeleteDateColumn({ nullable: true, select: false })` |
| `id` | `string` | `@PrimaryGeneratedColumn('uuid')` |
| `match` | `Match` | `@ManyToOne(() => Match, { onDelete: 'CASCADE' })`<br>`@JoinColumn({ name: 'match_id' })` |
| `match_id` | `string` | `@Column()` |
| `sender` | `User` | `@ManyToOne(() => User, (user) => user.sentMessages, { onDelete: 'CASCADE' })`<br>`@JoinColumn({ name: 'sender_id' })` |
| `sender_id` | `string` | `@Column()` |
| `content` | `string` | `@Column({ type: 'text' })` |
| `type` | `string` | `@Column({ type: 'varchar', length: 10, default: 'text' })` |
| `isRead` | `boolean` | `@Column({ default: false })` |
| `reactions` | `Record<string, string[]> &#124; null` | `@Column({ type: process.env.NODE_ENV === 'production' ? 'jsonb' : 'simple-json', nullable: true })` |
| `createdAt` | `Date` | `@CreateDateColumn()` |

### AuditLog — audit_logs

Fonte: [backend/src/common/security/audit-log.entity.ts](../backend/src/common/security/audit-log.entity.ts).

Restrições de classe: `@Index(['userId', 'createdAt'])`; `@Index(['event', 'createdAt'])`.

| Propriedade | Tipo TypeScript | Mapeamento declarado |
|---|---|---|
| `id` | `string` | `@PrimaryGeneratedColumn('uuid')` |
| `userId` | `string &#124; null` | `@Column({ type: 'varchar', nullable: true, length: 64 })` |
| `event` | `SecurityEvent` | `@Column({ type: 'varchar', length: 40 })` |
| `ipMasked` | `string &#124; null` | `@Column({ type: 'varchar', nullable: true, length: 45 })` |
| `userAgent` | `string &#124; null` | `@Column({ nullable: true, type: 'text' })` |
| `detail` | `string &#124; null` | `@Column({ nullable: true, type: 'text' })` |
| `createdAt` | `Date` | `@CreateDateColumn()` |

### EventComment — event_comments

Fonte: [backend/src/events/entities/event-comment.entity.ts](../backend/src/events/entities/event-comment.entity.ts).

| Propriedade | Tipo TypeScript | Mapeamento declarado |
|---|---|---|
| `inactiveAt` | `Date &#124; null` | `@DeleteDateColumn({ nullable: true, select: false })` |
| `id` | `string` | `@PrimaryGeneratedColumn('uuid')` |
| `event_id` | `string` | `@Column()` |
| `event` | `Event` | `@ManyToOne(() => Event, { onDelete: 'CASCADE' })`<br>`@JoinColumn({ name: 'event_id' })` |
| `user_id` | `string` | `@Column()` |
| `user` | `User` | `@ManyToOne(() => User, { onDelete: 'CASCADE' })`<br>`@JoinColumn({ name: 'user_id' })` |
| `content` | `string` | `@Column('text')` |
| `createdAt` | `Date` | `@CreateDateColumn()` |

### EventParticipant — event_participants

Fonte: [backend/src/events/entities/event-participant.entity.ts](../backend/src/events/entities/event-participant.entity.ts).

Restrições de classe: `@Unique(['user', 'event'])`.

| Propriedade | Tipo TypeScript | Mapeamento declarado |
|---|---|---|
| `inactiveAt` | `Date &#124; null` | `@DeleteDateColumn({ nullable: true, select: false })` |
| `id` | `string` | `@PrimaryGeneratedColumn('uuid')` |
| `user` | `User` | `@ManyToOne(() => User, (user) => user.eventParticipations, { onDelete: 'CASCADE' })`<br>`@JoinColumn({ name: 'user_id' })` |
| `user_id` | `string` | `@Column()` |
| `event` | `Event` | `@ManyToOne(() => Event, (event) => event.participants, { onDelete: 'CASCADE' })`<br>`@JoinColumn({ name: 'event_id' })` |
| `event_id` | `string` | `@Column()` |
| `joinedAt` | `Date` | `@CreateDateColumn()` |

### Event — events

Fonte: [backend/src/events/entities/event.entity.ts](../backend/src/events/entities/event.entity.ts).

| Propriedade | Tipo TypeScript | Mapeamento declarado |
|---|---|---|
| `inactiveAt` | `Date &#124; null` | `@DeleteDateColumn({ nullable: true, select: false })` |
| `id` | `string` | `@PrimaryGeneratedColumn('uuid')` |
| `title` | `string` | `@Column({ length: 200 })` |
| `description` | `string` | `@Column({ type: 'text', nullable: true })` |
| `sport` | `string` | `@Column({ length: 50 })` |
| `date` | `Date` | `@Column()` |
| `latitude` | `number` | `@Column({ type: 'real' })` |
| `longitude` | `number` | `@Column({ type: 'real' })` |
| `address` | `string` | `@Column({ nullable: true })` |
| `maxParticipants` | `number` | `@Column({ default: 10 })` |
| `isFlash` | `boolean` | `@Column({ default: false })` |
| `creator` | `User` | `@ManyToOne(() => User, (user) => user.createdEvents, { onDelete: 'CASCADE' })`<br>`@JoinColumn({ name: 'creator_id' })` |
| `creator_id` | `string` | `@Column()` |
| `participants` | `EventParticipant[]` | `@OneToMany(() => EventParticipant, (ep) => ep.event)` |
| `createdAt` | `Date` | `@CreateDateColumn()` |
| `updatedAt` | `Date` | `@UpdateDateColumn()` |

### Feedback — feedback

Fonte: [backend/src/feedback/feedback.entity.ts](../backend/src/feedback/feedback.entity.ts).

| Propriedade | Tipo TypeScript | Mapeamento declarado |
|---|---|---|
| `id` | `string` | `@PrimaryGeneratedColumn('uuid')` |
| `user_id` | `string &#124; null` | `@Column({ name: 'user_id', type: 'varchar', nullable: true })` |
| `user` | `User &#124; null` | `@ManyToOne(() => User, { onDelete: 'SET NULL', nullable: true })`<br>`@JoinColumn({ name: 'user_id' })` |
| `type` | `FeedbackType` | `@Column({ type: 'varchar', length: 20 })` |
| `rating` | `number &#124; null` | `@Column({ type: 'int', nullable: true })` |
| `message` | `string` | `@Column({ type: 'text' })` |
| `protocol` | `string &#124; null` | `@Column({ type: 'varchar', nullable: true, length: 24 })` |
| `userAgent` | `string &#124; null` | `@Column({ type: 'varchar', nullable: true, length: 200 })` |
| `status` | `string` | `@Column({ type: 'varchar', nullable: true, length: 20 })` |
| `createdAt` | `Date` | `@CreateDateColumn()` |

### Follow — follows

Fonte: [backend/src/follows/follow.entity.ts](../backend/src/follows/follow.entity.ts).

Restrições de classe: `@Unique(['follower_id', 'following_id'])`; `@Index(['following_id'])`; `@Index(['follower_id'])`.

| Propriedade | Tipo TypeScript | Mapeamento declarado |
|---|---|---|
| `inactiveAt` | `Date &#124; null` | `@DeleteDateColumn({ nullable: true, select: false })` |
| `id` | `string` | `@PrimaryGeneratedColumn('uuid')` |
| `follower_id` | `string` | `@Column({ name: 'follower_id' })` |
| `follower` | `User` | `@ManyToOne(() => User, { onDelete: 'CASCADE' })`<br>`@JoinColumn({ name: 'follower_id' })` |
| `following_id` | `string` | `@Column({ name: 'following_id' })` |
| `following` | `User` | `@ManyToOne(() => User, { onDelete: 'CASCADE' })`<br>`@JoinColumn({ name: 'following_id' })` |
| `createdAt` | `Date` | `@CreateDateColumn()` |

### Reward — gamification_rewards

Fonte: [backend/src/gamification/reward.entity.ts](../backend/src/gamification/reward.entity.ts).

Restrições de classe: `@Index(['user_id', 'source'], { unique: true })`; `@Index(['user_id', 'day'])`.

| Propriedade | Tipo TypeScript | Mapeamento declarado |
|---|---|---|
| `inactiveAt` | `Date &#124; null` | `@DeleteDateColumn({ nullable: true, select: false })` |
| `id` | `string` | `@PrimaryGeneratedColumn('uuid')` |
| `user_id` | `string` | `@Column()` |
| `user` | `User` | `@ManyToOne(() => User, { onDelete: 'CASCADE' })`<br>`@JoinColumn({ name: 'user_id' })` |
| `source` | `string` | `@Column({ length: 120 })` |
| `day` | `string` | `@Column({ length: 10 })` |
| `xp` | `number` | `@Column({ type: 'integer', default: 0 })` |
| `data` | `any` | `@Column({ type: 'simple-json', nullable: true })` |
| `createdAt` | `Date` | `@CreateDateColumn()` |

### GroupJoinRequest — group_join_requests

Fonte: [backend/src/groups/entities/group-join-request.entity.ts](../backend/src/groups/entities/group-join-request.entity.ts).

Restrições de classe: `@Unique(['group_id', 'user_id'])`.

| Propriedade | Tipo TypeScript | Mapeamento declarado |
|---|---|---|
| `inactiveAt` | `Date &#124; null` | `@DeleteDateColumn({ nullable: true, select: false })` |
| `id` | `string` | `@PrimaryGeneratedColumn('uuid')` |
| `group_id` | `string` | `@Column({ name: 'group_id' })` |
| `group` | `Group` | `@ManyToOne(() => Group, { onDelete: 'CASCADE' })`<br>`@JoinColumn({ name: 'group_id' })` |
| `user_id` | `string` | `@Column({ name: 'user_id' })` |
| `user` | `User` | `@ManyToOne(() => User, { onDelete: 'CASCADE' })`<br>`@JoinColumn({ name: 'user_id' })` |
| `status` | `GroupJoinRequestStatus` | `@Column({ type: 'varchar', length: 16, default: 'pending' })` |
| `createdAt` | `Date` | `@CreateDateColumn()` |
| `updatedAt` | `Date` | `@UpdateDateColumn()` |

### GroupMember — group_members

Fonte: [backend/src/groups/entities/group-member.entity.ts](../backend/src/groups/entities/group-member.entity.ts).

Restrições de classe: `@Unique(['group_id', 'user_id'])`.

| Propriedade | Tipo TypeScript | Mapeamento declarado |
|---|---|---|
| `inactiveAt` | `Date &#124; null` | `@DeleteDateColumn({ nullable: true, select: false })` |
| `id` | `string` | `@PrimaryGeneratedColumn('uuid')` |
| `group_id` | `string` | `@Column({ name: 'group_id' })` |
| `group` | `Group` | `@ManyToOne(() => Group, (g) => g.members, { onDelete: 'CASCADE' })`<br>`@JoinColumn({ name: 'group_id' })` |
| `user_id` | `string` | `@Column({ name: 'user_id' })` |
| `user` | `User` | `@ManyToOne(() => User, { onDelete: 'CASCADE' })`<br>`@JoinColumn({ name: 'user_id' })` |
| `role` | `GroupRole` | `@Column({ length: 16, default: 'member' })` |
| `contributedKm` | `number` | `@Column({ type: 'float', default: 0 })` |
| `contributedActivities` | `number` | `@Column({ default: 0 })` |
| `joinedAt` | `Date` | `@CreateDateColumn()` |

### Group — groups

Fonte: [backend/src/groups/entities/group.entity.ts](../backend/src/groups/entities/group.entity.ts).

| Propriedade | Tipo TypeScript | Mapeamento declarado |
|---|---|---|
| `inactiveAt` | `Date &#124; null` | `@DeleteDateColumn({ nullable: true, select: false })` |
| `id` | `string` | `@PrimaryGeneratedColumn('uuid')` |
| `name` | `string` | `@Column({ length: 80 })` |
| `description` | `string &#124; null` | `@Column({ type: 'text', nullable: true })` |
| `sport` | `string &#124; null` | `@Column({ type: 'varchar', length: 40, nullable: true })` |
| `city` | `string &#124; null` | `@Column({ type: 'varchar', length: 80, nullable: true })` |
| `isPrivate` | `boolean` | `@Column({ default: false })` |
| `inviteCode` | `string &#124; null` | `@Column({ type: 'varchar', length: 16, nullable: true })` |
| `avatarUrl` | `string &#124; null` | `@Column({ type: 'text', nullable: true })` |
| `coverUrl` | `string &#124; null` | `@Column({ type: 'text', nullable: true })` |
| `admin_id` | `string` | `@Column({ name: 'admin_id' })` |
| `admin` | `User` | `@ManyToOne(() => User)`<br>`@JoinColumn({ name: 'admin_id' })` |
| `memberCount` | `number` | `@Column({ default: 0 })` |
| `totalDistanceKm` | `number` | `@Column({ type: 'float', default: 0 })` |
| `totalActivities` | `number` | `@Column({ default: 0 })` |
| `members` | `GroupMember[]` | `@OneToMany(() => GroupMember, (m) => m.group)` |
| `createdAt` | `Date` | `@CreateDateColumn()` |
| `updatedAt` | `Date` | `@UpdateDateColumn()` |

### Like — likes

Fonte: [backend/src/matching/entities/like.entity.ts](../backend/src/matching/entities/like.entity.ts).

Restrições de classe: `@Unique(['fromUser', 'toUser'])`.

| Propriedade | Tipo TypeScript | Mapeamento declarado |
|---|---|---|
| `inactiveAt` | `Date &#124; null` | `@DeleteDateColumn({ nullable: true, select: false })` |
| `id` | `string` | `@PrimaryGeneratedColumn('uuid')` |
| `fromUser` | `User` | `@ManyToOne(() => User, (user) => user.sentLikes, { onDelete: 'CASCADE' })`<br>`@JoinColumn({ name: 'from_user_id' })` |
| `from_user_id` | `string` | `@Column()` |
| `toUser` | `User` | `@ManyToOne(() => User, (user) => user.receivedLikes, { onDelete: 'CASCADE' })`<br>`@JoinColumn({ name: 'to_user_id' })` |
| `to_user_id` | `string` | `@Column()` |
| `isLike` | `boolean &#124; null` | `@Column({ name: 'islike', type: 'boolean', nullable: true, default: false })` |
| `isSuperLike` | `boolean` | `@Column({ default: false })` |
| `createdAt` | `Date` | `@CreateDateColumn()` |

### Match — matches

Fonte: [backend/src/matching/entities/match.entity.ts](../backend/src/matching/entities/match.entity.ts).

| Propriedade | Tipo TypeScript | Mapeamento declarado |
|---|---|---|
| `inactiveAt` | `Date &#124; null` | `@DeleteDateColumn({ nullable: true, select: false })` |
| `id` | `string` | `@PrimaryGeneratedColumn('uuid')` |
| `user1` | `User` | `@ManyToOne(() => User, { onDelete: 'CASCADE' })`<br>`@JoinColumn({ name: 'user1_id' })` |
| `user1_id` | `string` | `@Column()` |
| `user2` | `User` | `@ManyToOne(() => User, { onDelete: 'CASCADE' })`<br>`@JoinColumn({ name: 'user2_id' })` |
| `user2_id` | `string` | `@Column()` |
| `createdAt` | `Date` | `@CreateDateColumn()` |

### Notification — notifications

Fonte: [backend/src/notifications/entities/notification.entity.ts](../backend/src/notifications/entities/notification.entity.ts).

Restrições de classe: `@Index(['user_id', 'createdAt'])`; `@Index(['user_id', 'isRead'])`.

| Propriedade | Tipo TypeScript | Mapeamento declarado |
|---|---|---|
| `inactiveAt` | `Date &#124; null` | `@DeleteDateColumn({ nullable: true, select: false })` |
| `id` | `string` | `@PrimaryGeneratedColumn('uuid')` |
| `user_id` | `string` | `@Column()` |
| `user` | `User` | `@ManyToOne(() => User, { onDelete: 'CASCADE' })`<br>`@JoinColumn({ name: 'user_id' })` |
| `type` | `NotificationType` | `@Column({ type: 'varchar' })` |
| `title` | `string` | `@Column()` |
| `body` | `string` | `@Column()` |
| `data` | `string &#124; null` | `@Column({ type: 'text', nullable: true })` |
| `isRead` | `boolean` | `@Column({ default: false })` |
| `createdAt` | `Date` | `@CreateDateColumn()` |

### PushToken — push_tokens

Fonte: [backend/src/notifications/entities/push-token.entity.ts](../backend/src/notifications/entities/push-token.entity.ts).

Restrições de classe: `@Unique(['user_id', 'token'])`.

| Propriedade | Tipo TypeScript | Mapeamento declarado |
|---|---|---|
| `inactiveAt` | `Date &#124; null` | `@DeleteDateColumn({ nullable: true, select: false })` |
| `id` | `string` | `@PrimaryGeneratedColumn('uuid')` |
| `user` | `User` | `@ManyToOne(() => User, { onDelete: 'CASCADE' })`<br>`@JoinColumn({ name: 'user_id' })` |
| `user_id` | `string` | `@Column()` |
| `token` | `string` | `@Column()` |
| `provider` | `'expo' &#124; 'fcm' &#124; 'apns'` | `@Column({ default: 'expo' })` |
| `platform` | `string` | `@Column({ nullable: true })` |
| `deviceName` | `string &#124; null` | `@Column({ nullable: true, type: 'varchar' })` |
| `createdAt` | `Date` | `@CreateDateColumn()` |
| `lastSeenAt` | `Date` | `@UpdateDateColumn()` |

### SegmentEffort — segment_efforts

Fonte: [backend/src/segments/segment-effort.entity.ts](../backend/src/segments/segment-effort.entity.ts).

Restrições de classe: `@Index(['segmentId', 'elapsedSec'])`.

| Propriedade | Tipo TypeScript | Mapeamento declarado |
|---|---|---|
| `inactiveAt` | `Date &#124; null` | `@DeleteDateColumn({ nullable: true, select: false })` |
| `verified` | `boolean` | `@Column({ default: false })` |
| `id` | `string` | `@PrimaryGeneratedColumn('uuid')` |
| `segmentId` | `string` | `@Index()`<br>`@Column({ name: 'segment_id', type: 'varchar' })` |
| `segment` | `Segment` | `@ManyToOne(() => Segment, { onDelete: 'CASCADE' })`<br>`@JoinColumn({ name: 'segment_id' })` |
| `userId` | `string` | `@Index()`<br>`@Column({ name: 'user_id', type: 'varchar' })` |
| `user` | `User` | `@ManyToOne(() => User, { onDelete: 'CASCADE' })`<br>`@JoinColumn({ name: 'user_id' })` |
| `activityId` | `string &#124; null` | `@Column({ name: 'activity_id', type: 'varchar', nullable: true })` |
| `elapsedSec` | `number` | `@Column({ name: 'elapsed_sec', type: 'int' })` |
| `createdAt` | `Date` | `@CreateDateColumn()` |

### Segment — segments

Fonte: [backend/src/segments/segment.entity.ts](../backend/src/segments/segment.entity.ts).

| Propriedade | Tipo TypeScript | Mapeamento declarado |
|---|---|---|
| `inactiveAt` | `Date &#124; null` | `@DeleteDateColumn({ nullable: true, select: false })` |
| `geometry` | `Array<{ latitude: number; longitude: number }> &#124; null` | `@Column({ type: 'simple-json', nullable: true })` |
| `id` | `string` | `@PrimaryGeneratedColumn('uuid')` |
| `name` | `string` | `@Column({ length: 100 })` |
| `description` | `string &#124; null` | `@Column({ type: 'text', nullable: true })` |
| `distanceMeters` | `number` | `@Column({ type: 'real' })` |
| `startLat` | `number` | `@Index()`<br>`@Column({ type: 'real' })` |
| `startLng` | `number` | `@Column({ type: 'real' })` |
| `endLat` | `number` | `@Column({ type: 'real' })` |
| `endLng` | `number` | `@Column({ type: 'real' })` |
| `city` | `string &#124; null` | `@Column({ type: 'varchar', length: 80, nullable: true })` |
| `sport` | `string` | `@Column({ type: 'varchar', length: 40, default: 'running' })` |
| `createdBy` | `string &#124; null` | `@Column({ name: 'created_by', type: 'varchar', nullable: true })` |
| `creator` | `User &#124; null` | `@ManyToOne(() => User, { onDelete: 'SET NULL', nullable: true })`<br>`@JoinColumn({ name: 'created_by' })` |
| `attemptsCount` | `number` | `@Column({ default: 0 })` |
| `bestTimeSec` | `number &#124; null` | `@Column({ type: 'int', nullable: true })` |
| `bestUserId` | `string &#124; null` | `@Column({ name: 'best_user_id', type: 'varchar', nullable: true })` |
| `createdAt` | `Date` | `@CreateDateColumn()` |

### StoryView — story_views

Fonte: [backend/src/stories/entities/story-view.entity.ts](../backend/src/stories/entities/story-view.entity.ts).

Restrições de classe: `@Unique(['story_id', 'viewer_id'])`.

| Propriedade | Tipo TypeScript | Mapeamento declarado |
|---|---|---|
| `inactiveAt` | `Date &#124; null` | `@DeleteDateColumn({ nullable: true, select: false })` |
| `id` | `string` | `@PrimaryGeneratedColumn('uuid')` |
| `story` | `Story` | `@ManyToOne(() => Story, (story) => story.views, { onDelete: 'CASCADE' })`<br>`@JoinColumn({ name: 'story_id' })` |
| `story_id` | `string` | `@Column()` |
| `viewer` | `User` | `@ManyToOne(() => User, { onDelete: 'CASCADE' })`<br>`@JoinColumn({ name: 'viewer_id' })` |
| `viewer_id` | `string` | `@Column()` |
| `viewedAt` | `Date` | `@CreateDateColumn()` |

### Story — stories

Fonte: [backend/src/stories/entities/story.entity.ts](../backend/src/stories/entities/story.entity.ts).

| Propriedade | Tipo TypeScript | Mapeamento declarado |
|---|---|---|
| `inactiveAt` | `Date &#124; null` | `@DeleteDateColumn({ nullable: true, select: false })` |
| `id` | `string` | `@PrimaryGeneratedColumn('uuid')` |
| `user` | `User` | `@ManyToOne(() => User, { onDelete: 'CASCADE' })`<br>`@JoinColumn({ name: 'user_id' })` |
| `user_id` | `string` | `@Column()` |
| `mediaUrl` | `string` | `@Column()` |
| `mediaType` | `'image' &#124; 'video'` | `@Column({ default: 'image' })` |
| `caption` | `string &#124; null` | `@Column({ type: 'text', nullable: true })` |
| `activity_id` | `string &#124; null` | `@Column({ type: 'varchar', nullable: true })` |
| `sport` | `string &#124; null` | `@Column({ type: 'varchar', nullable: true })` |
| `distanceKm` | `number &#124; null` | `@Column({ type: 'real', nullable: true })` |
| `viewCount` | `number` | `@Column({ default: 0 })` |
| `likeCount` | `number` | `@Column({ default: 0 })` |
| `createdAt` | `Date` | `@CreateDateColumn()` |
| `expiresAt` | `Date` | `@Column({ type: process.env.NODE_ENV === 'production' ? 'timestamp' : 'datetime', })` |
| `views` | `StoryView[]` | `@OneToMany(() => StoryView, (view) => view.story)` |

### SubscriptionTransaction — subscription_transactions

Fonte: [backend/src/subscriptions/subscription-transaction.entity.ts](../backend/src/subscriptions/subscription-transaction.entity.ts).

| Propriedade | Tipo TypeScript | Mapeamento declarado |
|---|---|---|
| `id` | `string` | `@PrimaryGeneratedColumn('uuid')` |
| `user_id` | `string` | `@Column({ name: 'user_id' })` |
| `user` | `User` | `@ManyToOne(() => User, { onDelete: 'CASCADE' })`<br>`@JoinColumn({ name: 'user_id' })` |
| `tier` | `string` | `@Column({ type: 'varchar', length: 20 })` |
| `amountCents` | `number` | `@Column({ type: 'int' })` |
| `status` | `SubscriptionTransactionStatus` | `@Column({ type: 'varchar', length: 16, default: 'pending' })` |
| `paidAt` | `Date &#124; null` | `@Column({ type: process.env.NODE_ENV === 'production' ? 'timestamp' : 'datetime', nullable: true })` |
| `createdAt` | `Date` | `@CreateDateColumn()` |

### TerritoryCell — territory_cells

Fonte: [backend/src/territory/entities/territory-cell.entity.ts](../backend/src/territory/entities/territory-cell.entity.ts).

| Propriedade | Tipo TypeScript | Mapeamento declarado |
|---|---|---|
| `capturedAt` | `string` | `@Column({ type: 'bigint', default: 0 })` |
| `cellId` | `string` | `@PrimaryColumn({ type: 'varchar', length: 40 })` |
| `ownerId` | `string` | `@Index()`<br>`@Column({ type: 'varchar', length: 64 })` |
| `ownerName` | `string` | `@Column({ type: 'varchar', length: 100 })` |
| `ownerColor` | `string` | `@Column({ type: 'varchar', length: 30 })` |
| `lat` | `number` | `@Index()`<br>`@Column({ type: 'real' })` |
| `lng` | `number` | `@Index()`<br>`@Column({ type: 'real' })` |
| `claimCount` | `number` | `@Column({ type: 'int', default: 1 })` |
| `updatedAt` | `Date` | `@UpdateDateColumn()` |

### BannedCpf — banned_cpfs

Fonte: [backend/src/users/entities/banned-cpf.entity.ts](../backend/src/users/entities/banned-cpf.entity.ts).

| Propriedade | Tipo TypeScript | Mapeamento declarado |
|---|---|---|
| `cpfHash` | `string` | `@PrimaryColumn({ type: 'varchar', length: 64 })` |
| `reason` | `string &#124; null` | `@Column({ type: 'varchar', length: 200, nullable: true })` |
| `createdAt` | `Date` | `@CreateDateColumn()` |

### UserBlock — user_blocks

Fonte: [backend/src/users/entities/user-block.entity.ts](../backend/src/users/entities/user-block.entity.ts).

| Propriedade | Tipo TypeScript | Mapeamento declarado |
|---|---|---|
| `id` | `string` | `@PrimaryGeneratedColumn('uuid')` |
| `blocker_id` | `string` | `@Column()` |
| `blocker` | `User` | `@ManyToOne(() => User, { onDelete: 'CASCADE' })`<br>`@JoinColumn({ name: 'blocker_id' })` |
| `blocked_id` | `string` | `@Column()` |
| `blocked` | `User` | `@ManyToOne(() => User, { onDelete: 'CASCADE' })`<br>`@JoinColumn({ name: 'blocked_id' })` |
| `createdAt` | `Date` | `@CreateDateColumn()` |

### UserReport — user_reports

Fonte: [backend/src/users/entities/user-report.entity.ts](../backend/src/users/entities/user-report.entity.ts).

| Propriedade | Tipo TypeScript | Mapeamento declarado |
|---|---|---|
| `id` | `string` | `@PrimaryGeneratedColumn('uuid')` |
| `reporter_id` | `string` | `@Column()` |
| `reporter` | `User` | `@ManyToOne(() => User, { onDelete: 'CASCADE' })`<br>`@JoinColumn({ name: 'reporter_id' })` |
| `reported_id` | `string` | `@Column()` |
| `reported` | `User` | `@ManyToOne(() => User, { onDelete: 'CASCADE' })`<br>`@JoinColumn({ name: 'reported_id' })` |
| `reason` | `ReportReason` | `@Column({ type: 'varchar' })` |
| `description` | `string` | `@Column({ type: 'text', nullable: true })` |
| `status` | `ModerationStatus` | `@Column({ type: 'varchar', default: ModerationStatus.PENDING })` |
| `reviewed_by` | `string &#124; null` | `@Column({ type: 'varchar', nullable: true })` |
| `reviewedAt` | `Date &#124; null` | `@Column({ type: process.env.NODE_ENV === 'production' ? 'timestamp' : 'datetime', nullable: true })` |
| `createdAt` | `Date` | `@CreateDateColumn()` |

### User — users

Fonte: [backend/src/users/entities/user.entity.ts](../backend/src/users/entities/user.entity.ts).

| Propriedade | Tipo TypeScript | Mapeamento declarado |
|---|---|---|
| `id` | `string` | `@PrimaryGeneratedColumn('uuid')` |
| `name` | `string` | `@Column({ length: 100 })` |
| `email` | `string` | `@Column({ unique: true, length: 255 })` |
| `googleSubject` | `string &#124; null` | `@Column({ type: 'varchar', length: 255, nullable: true, unique: true, select: false })` |
| `password` | `string` | `@Column({ select: false })` |
| `bio` | `string &#124; null` | `@Column({ type: 'text', nullable: true })` |
| `prompts` | `{ q: string; a: string }[] &#124; null` | `@Column({ type: 'simple-json', nullable: true })` |
| `territoryColor` | `string &#124; null` | `@Column({ type: 'varchar', length: 30, nullable: true })` |
| `avatarUrl` | `string &#124; null` | `@Column({ type: 'varchar', nullable: true })` |
| `bannerUrl` | `string &#124; null` | `@Column({ type: 'text', nullable: true })` |
| `profilePhotos` | `string[] &#124; null` | `@Column({ type: 'simple-json', nullable: true })` |
| `birthDate` | `string &#124; null` | `@Column({ type: 'varchar', nullable: true })` |
| `weightKg` | `number &#124; null` | `@Column({ type: 'real', nullable: true })` |
| `heightCm` | `number &#124; null` | `@Column({ type: 'real', nullable: true })` |
| `gender` | `string &#124; null` | `@Column({ type: 'varchar', length: 10, nullable: true })` |
| `sports` | `string[] &#124; null` | `@Column({ type: 'simple-array', nullable: true })` |
| `level` | `SportLevel` | `@Column({ type: 'varchar', default: SportLevel.BEGINNER })` |
| `objectives` | `string[] &#124; null` | `@Column({ type: 'simple-array', nullable: true })` |
| `hobbies` | `string[] &#124; null` | `@Column({ type: 'simple-array', nullable: true })` |
| `availability` | `string[] &#124; null` | `@Column({ type: 'simple-array', nullable: true })` |
| `latitude` | `number &#124; null` | `@Column({ type: 'real', nullable: true })` |
| `longitude` | `number &#124; null` | `@Column({ type: 'real', nullable: true })` |
| `city` | `string &#124; null` | `@Column({ type: 'varchar', nullable: true })` |
| `isProfileVisible` | `boolean` | `@Column({ default: true })` |
| `showLocation` | `boolean` | `@Column({ default: false })` |
| `isActive` | `boolean` | `@Column({ default: true })` |
| `onboardingCompleted` | `boolean` | `@Column({ default: false })` |
| `emailVerified` | `boolean` | `@Column({ default: false })` |
| `emailVerificationToken` | `string &#124; null` | `@Column({ nullable: true, select: false, type: 'varchar' })` |
| `emailVerificationExpires` | `Date &#124; null` | `@Column({ type: process.env.NODE_ENV === 'production' ? 'timestamp' : 'datetime', nullable: true, select: false })` |
| `emailVerificationAttempts` | `number` | `@Column({ default: 0, select: false })` |
| `resetPasswordToken` | `string &#124; null` | `@Column({ nullable: true, select: false, type: 'varchar' })` |
| `resetPasswordExpires` | `Date &#124; null` | `@Column({ type: process.env.NODE_ENV === 'production' ? 'timestamp' : 'datetime', nullable: true, select: false })` |
| `failedLoginAttempts` | `number` | `@Column({ default: 0, select: false })` |
| `lockedUntil` | `Date &#124; null` | `@Column({ type: process.env.NODE_ENV === 'production' ? 'timestamp' : 'datetime', nullable: true, select: false })` |
| `lastLoginAt` | `Date &#124; null` | `@Column({ type: process.env.NODE_ENV === 'production' ? 'timestamp' : 'datetime', nullable: true, select: false })` |
| `lastLoginIp` | `string &#124; null` | `@Column({ type: 'varchar', nullable: true, select: false })` |
| `twoFactorSecret` | `string &#124; null` | `@Column({ nullable: true, select: false, type: 'varchar' })` |
| `twoFactorEnabled` | `boolean` | `@Column({ default: false })` |
| `subscriptionTier` | `string` | `@Column({ type: 'varchar', length: 20, default: 'free' })` |
| `subscriptionExpiresAt` | `Date &#124; null` | `@Column({ type: process.env.NODE_ENV === 'production' ? 'timestamp' : 'datetime', nullable: true })` |
| `isVerified` | `boolean` | `@Column({ default: false })` |
| `isAdmin` | `boolean` | `@Column({ default: false })` |
| `pushNotificationsEnabled` | `boolean` | `@Column({ default: true })` |
| `emailNotificationsEnabled` | `boolean` | `@Column({ default: true })` |
| `inAppNotificationsEnabled` | `boolean` | `@Column({ default: true })` |
| `themeMode` | `'dark' &#124; 'light'` | `@Column({ type: 'varchar', length: 10, default: 'dark' })` |
| `cpfHash` | `string &#124; null` | `@Column({ type: 'varchar', length: 64, nullable: true, select: false })` |
| `totalXP` | `number` | `@Column({ default: 0 })` |
| `gamificationStartedAt` | `Date` | `@Column({ type: process.env.NODE_ENV === 'production' ? 'timestamp' : 'datetime', default: () => 'CURRENT_TIMESTAMP' })` |
| `createdAt` | `Date` | `@CreateDateColumn()` |
| `updatedAt` | `Date` | `@UpdateDateColumn()` |
| `deletedAt` | `Date &#124; null` | `@DeleteDateColumn({ select: false })` |
| `sentLikes` | `Like[]` | `@OneToMany(() => Like, (like) => like.fromUser)` |
| `receivedLikes` | `Like[]` | `@OneToMany(() => Like, (like) => like.toUser)` |
| `sentMessages` | `Message[]` | `@OneToMany(() => Message, (message) => message.sender)` |
| `createdEvents` | `Event[]` | `@OneToMany(() => Event, (event) => event.creator)` |
| `eventParticipations` | `EventParticipant[]` | `@OneToMany(() => EventParticipant, (ep) => ep.user)` |
| `activities` | `Activity[]` | `@OneToMany(() => Activity, (activity) => activity.user)` |

### VerificationRequest — verification_requests

Fonte: [backend/src/verification/verification-request.entity.ts](../backend/src/verification/verification-request.entity.ts).

| Propriedade | Tipo TypeScript | Mapeamento declarado |
|---|---|---|
| `id` | `string` | `@PrimaryGeneratedColumn('uuid')` |
| `user_id` | `string` | `@Column()` |
| `user` | `User` | `@ManyToOne(() => User, { onDelete: 'CASCADE' })`<br>`@JoinColumn({ name: 'user_id' })` |
| `selfieKey` | `string &#124; null` | `@Column({ type: 'text', nullable: true, select: false })` |
| `documentFrontKey` | `string &#124; null` | `@Column({ type: 'text', nullable: true, select: false })` |
| `documentBackKey` | `string &#124; null` | `@Column({ type: 'text', nullable: true, select: false })` |
| `status` | `VerificationStatus` | `@Column({ type: 'varchar', default: VerificationStatus.PENDING })` |
| `reviewed_by` | `string &#124; null` | `@Column({ type: 'varchar', nullable: true })` |
| `rejectionReason` | `string &#124; null` | `@Column({ type: 'text', nullable: true })` |
| `reviewedAt` | `Date &#124; null` | `@Column({ type: process.env.NODE_ENV === 'production' ? 'timestamp' : 'datetime', nullable: true })` |
| `createdAt` | `Date` | `@CreateDateColumn()` |
| `updatedAt` | `Date` | `@UpdateDateColumn()` |

## Conferência do banco implantado

Para um DER físico, comparar tabelas, colunas, constraints, índices e migrations aplicadas mediante exportação somente de estrutura. Usar os dados sintéticos do TCC; o dicionário não contém registros de usuários nem credenciais. Os diagramas acadêmicos podem declarar um recorte menor do que o modelo ORM, como o recorte sem stories.
