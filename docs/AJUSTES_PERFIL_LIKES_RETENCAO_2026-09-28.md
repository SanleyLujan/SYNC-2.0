# Perfil, curtidas, retenção e navegador — 28/09/2026

> **Registro histórico de 28/09, contextualizado em 26/11/2026.** Perfil, curtir/passar e desativação estão implementados no escopo atual. Para situação vigente, usar [requisitos](../IMPLEMENTACOES_REQUISITOS.md). Instruções de publicação abaixo pertencem à rodada original.


## Comportamento implementado

- O destaque do perfil público usa a primeira foto da galeria, como o Descobrir. Sem galeria ou se a imagem falhar, usa o avatar; se ambos falharem, usa a imagem padrão. Falha ao recarregar um perfil indisponível remove os dados antigos da tela.
- Super like removido dos controles, das curtidas recebidas e do catálogo de conquistas. A coluna histórica `isSuperLike` permanece na base, sem novos super likes.
- `likes.islike`: `true` significa curtir; `false`, passar. `createdAt` registra a decisão atual. Repetir a mesma requisição conserva sua data e não duplica o match. Alterar uma decisão atualiza o valor e a data. Match novo exige dois `true`; contas inativas e bloqueios impedem novas interações. No PostgreSQL, as duas contas são bloqueadas em ordem durante a transação para serializar swipes concorrentes.
- Excluir a conta agora desativa `users.isActive`, oculta o perfil, preenche `deletedAt`, revoga refresh tokens e preserva nome, email, fotos e registros associados. A remoção automática após 30 dias foi retirada. A exclusão da conta não chama mais a remoção dos documentos privados de verificação.
- `inactiveAt` marca o conteúdo retido em 29 tabelas. Consultas e joins normais do TypeORM o omitem. O processo abrange conversas/mensagens, curtidas, seguidores, atividades/pontos, publicações/comentários/reações, eventos, grupos/participações, stories, desafios, conquistas, esforços de segmentos e notificações. Conteúdo de outros autores continua visível; contadores, rankings e notificações ligados ao conteúdo oculto são atualizados. Dados de auditoria/moderação continuam sob os controles administrativos existentes; territórios já filtram o estado do dono.
- Desativação e retenção acontecem na mesma transação. Uma falha reverte ambas. Exclusões posteriores de publicações, comentários, grupos ou eventos também preservam seus registros e dependências, evitando apagar evidências por cascata.
- No navegador, o app mantém a coluna central de até 480 px. Cartões e gestos usam essa largura e acompanham redimensionamento. Descobrir pode rolar em janelas baixas, filtros têm largura limitada e stories respeitam o contêiner.

## Aplicar no banco existente

Usar o arquivo completo [2026-09-28-likes-e-contas-inativas.sql](../backend/sql/2026-09-28-likes-e-contas-inativas.sql), e não somente um `ADD COLUMN islike`. A versão nova consulta também `inactiveAt` nas tabelas relacionadas.

1. Preparar backup e a troca do backend, mantendo o serviço antigo parado durante a aplicação: ele ainda contém a rotina antiga de purga.
2. Executar o SQL no PostgreSQL/Supabase da instalação. O script é transacional e reexecutável. Também está disponível a migration `1790553600000`, equivalente ao SQL manual, aplicada pelo fluxo existente de migrations. Usar `DB_SYNCHRONIZE=false` no ambiente existente.
3. Publicar backend e frontend atualizados; validar com contas de teste a curtida, o match mútuo e a desativação.

O SQL adiciona as colunas e marca conteúdo de contas já inativas. Não recupera dados que versões anteriores já apagaram ou anonimizaram. Não foi executado em produção nesta entrega.

### Ações antigas indeterminadas

O banco anterior gravava likes comuns e passes de forma indistinguível. Por isso, `islike` admite `NULL` para esse legado. Somente super likes antigos, que têm evidência explícita, são convertidos para `true`. Não classificar todos os registros antigos como curtidas. As decisões novas sempre recebem um booleano; ações indeterminadas não contam como likes e podem ser reapresentadas na descoberta, exceto pares com match existente.

Matches antigos e conversas existentes não são destruídos por esta migração. A legitimidade de matches gerados pelo comportamento antigo não pode ser reconstruída com segurança a partir desses dados.

```sql
SELECT from_user_id, to_user_id, islike, "createdAt", "inactiveAt"
FROM likes
ORDER BY "createdAt" DESC;
```

## Validação e limites

TypeScript do backend e frontend, suítes Jest e exportação Expo Web. Testes novos usam um banco SQLite isolado com as entidades reais: pass versus like, reciprocidade, repetição, legado, bloqueios, retenção de todas as tabelas públicas, revogação, conteúdo de outro autor e rollback. Um teste mantém SQL manual e migration idênticos.

`mobile/scripts/qa-profile-discovery.cjs` usa Playwright com APIs interceptadas e dados fictícios: 1440×900, 1366×650, 390×844 e 320×568, em ambos os temas, incluindo redimensionamento, foto principal e envio de like sem super like. Configurar `PLAYWRIGHT_MODULE`, `WEB_BUILD_DIR` e, opcionalmente, `SOCIAL_UI_OUTPUT`; executar com Node após exportar o app. Capturas foram inspecionadas.

Não substitui validação no PostgreSQL de produção, de concorrência entre múltiplas instâncias ou em aparelhos nativos. Conteúdo já baixado, notificações já entregues e URLs de mídia anteriormente compartilhadas não são revogados por ocultar os registros no app. A conta não é reativada automaticamente por novo cadastro com o mesmo email.
