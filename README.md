# SYNC

**Aplicativo social esportivo · Sanley Lujan · Documentação atualizada em 26/11/2026**

O SYNC reúne parceiros esportivos, feed, chat, mapas, eventos, grupos, registro de atividades e gamificação em uma aplicação web/PWA. O responsável confirmou em 26/11/2026 que as funcionalidades disponíveis estão funcionando no uso prático do app.

- [Abrir o app](https://sync-2-0-blush.vercel.app)
- [Repositório](https://github.com/SanleyLujan/SYNC-2.0)
- [Integração contínua](https://github.com/SanleyLujan/SYNC-2.0/actions)

## Documentação vigente

| Material | Conteúdo |
|---|---|
| [Requisitos funcionais implementados](IMPLEMENTACOES_REQUISITOS.md) | 36 comportamentos do escopo atual com ator, regra e referência ao código |
| [Documentação principal](DOCUMENTACAO.md) | Arquitetura, fluxos, dados, segurança, configuração e operação |
| [Acompanhamento dos 42 tópicos](PLANO_CORRECOES_42_TOPICOS.md) | 34 atendidos, 1 evolução de infraestrutura e 7 fora do escopo ativo |
| [Melhorias futuras](MELHORIAS_FUTURAS.md) | Evoluções que ampliam a versão atual |
| [Base para atualizar o TCC](docs/RESUMO_PARA_TCC.md) | Texto-base e orientação para corrigir requisitos, implementação, resultados e trabalhos futuros |
| [Guia do TCC](docs/GUIA_TCC.md) | Rastreabilidade acadêmica, telas, diagramas e burndown |
| [Inventário técnico](docs/INVENTARIO_TECNICO.md) | Rotas, telas, navegação, testes e migrations extraídos do código |
| [Modelo de dados](docs/MODELO_DADOS.md) | 40 classes ORM, atributos, tabelas e relações |
| [Validação desta revisão](docs/VALIDACAO_DOCUMENTAL_2026-11-26.md) | Evidências, verificações e limites da atualização |

## Funcionalidades disponíveis

Cadastro, confirmação de email, login por senha/Google web, recuperação e sessão; onboarding, perfil e galeria; descoberta, curtir/passar, match, seguir e bloqueios; chat com histórico, leitura, reações e presença por heartbeat; feed/comentários; mapas, academias OSM, clima e planejamento de rotas; treino, metas, pausas, recuperação local, resumo, histórico, GPX, live, estatísticas e recordes; missões, XP, conquistas, desafios, ranking, territórios e segmentos; grupos públicos/privados com aprovação; eventos com participantes atualizados; notificações internas, tema, acessibilidade, planos de treino, identidade manual, moderação e suporte.

O escopo entregue é web/PWA. GPS depende dos pontos fornecidos pelo navegador; a recuperação mantém tempo e dados locais sem preencher lacunas de percurso. Notificações externas com navegador fechado, pagamentos/Premium, Bluetooth, coach de áudio, stories sem entrada ativa e IA generativa estão fora da entrega. Detalhes na [matriz funcional](IMPLEMENTACOES_REQUISITOS.md).

## Tecnologias

TypeScript, React 18, React Native 0.76, Expo 52 e React Native Web; NestJS 10, Express, TypeORM e PostgreSQL; Socket.IO; Leaflet/CARTO/OpenStreetMap. Frontend configurado na Vercel, API no Render e banco/storage privado no Supabase. A autenticação pertence à API NestJS.

## Execução local

Pré-requisitos e variáveis em [execução local](DOCUMENTACAO.md#execucao-local). Instale dependências e configure os arquivos .env locais antes de iniciar cada projeto:

```bash
cd backend
npm ci --legacy-peer-deps
npm run start:dev
```

Em outro terminal:

```bash
cd mobile
npm ci --legacy-peer-deps
npm run web
```

Defina EXPO_PUBLIC_API_URL explicitamente para a API de teste. Provisionamento, migrations, storage e publicação estão na [operação](DOCUMENTACAO.md#operacao-e-recuperacao).

## Manutenção

Mudanças de comportamento devem atualizar requisitos, acompanhamento dos tópicos e testes correspondentes. Documentos históricos têm aviso explícito e não determinam o estado funcional vigente. Não versionar .env, credenciais, documentos ou dados pessoais.

**Licença:** não há arquivo LICENSE dedicado na base revisada; formalizar a licença antes de afirmar autorização de redistribuição documentada.
