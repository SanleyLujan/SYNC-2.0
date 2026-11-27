# SYNC — base essencial para atualizar o artigo do TCC

> **REGISTRO HISTÓRICO — substituído em 26/11/2026.** Cores, pendências, testes e referências abaixo descrevem a época de elaboração. Para a situação atual, usar [requisitos](../../IMPLEMENTACOES_REQUISITOS.md), [plano vigente](../../PLANO_CORRECOES_42_TOPICOS.md) e [guia do TCC](../../docs/GUIA_TCC.md). O conteúdo foi preservado e os destinos dos links foram ajustados à pasta histórica.


**Revisão:** 13/09/2026. **Base:** artigo `TCC SYNC  impressão.docx`, código `ba0ea43` e plano dos 42 tópicos revisado em 11/09/2026.

Esta orientação acompanha as seções do artigo recebido. A revisão é de conteúdo, não da diagramação do Word; o original não foi alterado. Implementação, teste local e funcionamento em produção são evidências diferentes.

## 1. Resumo, Abstract e Introdução

Manter o problema central: dificuldade de reunir parceiros, grupos e atividades esportivas locais. Apresentar a redução do sedentarismo como benefício a investigar, não como resultado demonstrado pelo projeto.

**Texto-base para adaptar ao Resumo:**

> O SYNC é uma plataforma social esportiva voltada à conexão entre praticantes e à organização de atividades presenciais. Seu objetivo é reunir descoberta de parceiros, eventos, interação social e registro de treinos em um ambiente integrado. A aplicação é disponibilizada como site e PWA instalável, desenvolvida predominantemente em TypeScript, com React Native, Expo e React Native Web na interface, NestJS no backend e PostgreSQL no Supabase. O escopo contempla perfis esportivos, interesses recíprocos, chat, mapa, atividades e gamificação. A implementação reúne funcionalidades com validação local e outras dependentes de configuração, testes em dispositivos ou complementação. A avaliação distingue os resultados técnicos obtidos dos efeitos sociais esperados, ainda não demonstrados por pesquisa com usuários.

Acrescentar a metodologia efetivamente utilizada e os resultados finais antes da entrega; atualizar o Abstract com o mesmo conteúdo. Não inventar entrevistas, questionários ou experimento.

Corrigir o roteiro dos capítulos na Introdução: ele chama o capítulo 3 de metodologia e o 4 de modelagem, mas o sumário apresenta especificação e riscos. Seguir a estrutura confirmada pelo orientador.

## 2. Arquitetura e tecnologias — seções 3.8, 3.10 e 3.11

| Assunto | Informação atual para substituir a descrição antiga |
|---|---|
| Plataforma | Web/PWA, predominantemente TypeScript/TSX. Há base nativa, mas esta revisão não comprova publicação nas lojas Android/iOS. |
| Interface | React Native + Expo 52 + React Native Web. TypeScript não substituiu o Expo. |
| Backend e banco | Node.js + NestJS + TypeORM; PostgreSQL no Supabase. Não apresentar PostGIS como integração implementada sem evidência. |
| Autenticação | Da própria API NestJS, com JWT e hash de senha bcrypt; não usa Supabase Auth. Hash não é criptografia reversível. |
| Mapas e locais | Leaflet com mapas-base CARTO na web, não Mapbox. Academias vêm do OpenStreetMap via Overpass; a cobertura varia. |
| Localização e rotas | Geolocalização do navegador na web; Expo Location no caminho nativo. Roteamento FOSSGIS/OSRM. GPS depende de permissão/sinal e não é garantido com PWA suspenso. |
| Tempo real | Socket.IO no chat e compartilhamento de atividade; não generalizar para todos os eventos, rankings e notificações. |
| Notificações | Internas ao app. Web Push com app fechado não foi implementado; não apresentar Firebase Cloud Messaging como integração entregue. |
| Hospedagem | Configuração atual: frontend na Vercel, backend no Render e banco no Supabase. Não listar alternativas futuras como implantação real. |
| Arquivos | Identidade em storage privado do Supabase; parte das mídias comuns permanece em disco efêmero, podendo desaparecer após reinício/redeploy. |

**Arquitetura resumida:** a interface consome a API NestJS, que executa regras de negócio e acessa PostgreSQL por TypeORM. Serviços externos fornecem mapas, locais e rotas; Socket.IO atende os fluxos citados. Não afirmar escalabilidade, disponibilidade contínua ou backups testados sem evidência operacional.

## 3. Escopo e requisitos — seções 3.2 a 3.7

Preservar os **RF01–RF40** do artigo. Os **42 tópicos do plano são correções**, não a mesma numeração de requisitos.

| Requisito do artigo | Ajuste necessário |
|---|---|
| RF01–RF03: cadastro e acesso | O registro exige nome, email, senha, confirmação de senha e CPF; data de nascimento não consta no DTO de registro. Incluir confirmação de email e recuperação de senha. |
| RF08–RF16: descoberta e chat | Distinguir curtir, seguir e match recíproco. Descartes/Super Like têm lacunas; presença e garantia de entrega do chat também. |
| RF19–RF24: eventos e grupos | Fluxos básicos existem; lotação concorrente, lembretes, convites e transferência de administração têm pendências. |
| RF25–RF29: mapa e atividades | Distinguir posição própria, descoberta e compartilhamento autorizado. Academias são cadastros OSM. Academia prioriza tempo; corrida/ciclismo usam distância. GPS contínuo em segundo plano não é entrega web. |
| RF33–RF35: rankings e conquistas | Descrever critérios reais; ranking esportivo não equivale a nível de XP. Conquistas/gamificação ainda exigem validação operacional. |
| RF36: Premium | Retirado do escopo ativo. Marcar como adiado/removido, não disponível. |
| RF37: push | Separar notificações internas das recebidas com app fechado; a segunda modalidade está pendente na web. |
| RF38–RF39: administração | Painel de denúncias e identidade existe, condicionado à configuração privada e testes. Isso não comprova os relatórios gerais de uso/engajamento previstos no RF39. |

Acrescentar requisitos, com numeração acordada pelo grupo, para:

- **Identidade:** selfie e documento frente/verso, análise manual por administrador autorizado e selo após aprovação; não é prova de vida automática.
- **Missões:** catálogo de 45 objetivos curtos; até três selecionados por conta/dia e progresso por atividades concluídas.
- **XP/níveis:** 2 XP por minuto elegível, até 40 por atividade; missões e desafios concedem 20, sob teto compartilhado de 100 XP/dia. Nível a cada 500 XP.
- **Desafios:** entre matches, com aceite, objetivos curtos e prazo; ambos podem concluir. O teto de XP é regra de produto, não recomendação médica.

Revisar o MoSCoW: prioridade original não significa conclusão; wearables não são entrega atual. Administrador e usuário são atores; organizador é papel do usuário. Instituição/orientador são stakeholders acadêmicos, não atores do software sem interação definida.

Nos **RNF01–RNF08**, separar objetivo de qualidade de resultado medido. Compatibilidade deve refletir web/PWA; desempenho, acessibilidade, disponibilidade e segurança precisam de critérios e evidências. Não afirmar conformidade legal ou segurança absoluta apenas pela escolha de tecnologias.

## 4. O que corrigir ou completar no restante do artigo

| Seção | Conteúdo mínimo necessário |
|---|---|
| Elementos iniciais | Conferir autores, orientador, curso e datas; retirar nomes genéricos, “MODELO” e instruções. Atualizar sumário e listas ao final. |
| Fundamentação | Substituir exemplos didáticos de citações, figuras e tabelas sobre disciplinas por conteúdo do projeto. Conferir fontes dos percentuais e comparações com concorrentes; não foram verificadas nesta revisão. |
| Levantamento/metodologia | Confirmar e descrever a observação e o MoSCoW declarados no artigo, com registros disponíveis. Não atribuir pesquisa com usuários ou divisão de tarefas sem evidência. |
| Logotipo — 3.9 | Usar logo e capturas atuais. A interface utiliza azul no tema escuro e coral no claro; os textos sobre predominância roxa estão desatualizados. Confirmar a explicação conceitual do símbolo com seu autor. |
| Riscos — capítulo 4 | GPS, dependência de serviços gratuitos, mídia efêmera e exposição de dados; indicar mitigação existente e lacuna restante. |
| Configuração — capítulo 5 | Repositório Git, organização frontend/backend, variáveis sem valores secretos e migrations. |
| Testes — capítulo 6 | Versão, data, ambiente, cenário e resultado. Separar testes automatizados, manuais e validação por usuários. |
| Implantação — capítulo 7 | Infraestrutura configurada e instalação; distinguir configuração versionada de publicação confirmada. |
| Conclusão — capítulo 8 | Objetivos, entregas demonstradas, limitações e trabalhos futuros. Não afirmar melhoria da saúde ou adesão ao esporte sem pesquisa. |
| Apêndices/manuais | Produzir os artefatos exigidos: telas, casos de uso, classes, DER, dicionário e instruções. Completar ou retirar chamadas a materiais ausentes. |

Os capítulos 4–8 e apêndices aparecem no sumário, mas não foi localizado seu desenvolvimento correspondente no corpo extraído do arquivo recebido. A bibliografia também precisa ser conciliada com as citações: há exemplos do modelo com autores/anos diferentes e referências genéricas ou incompletas. A conferência bibliográfica continua pendente.

## 5. Resultados e limitações a registrar

O plano registra, em **11/09/2026**, **77 testes backend e 52 frontend aprovados — 129 no total**. Citar como validação automatizada local daquela versão, não como comprovação de todos os requisitos, GPS físico, produção ou segurança. Não foram reexecutados nesta revisão textual.

Missões, XP, desafios, conquistas, academias e estatísticas têm implementação para validar. Identidade/administração dependem também de configuração privada. Outros amarelos ainda precisam de implementação: não escrever que todos aguardam somente testes.

Para cada resultado adicional, registrar **versão/data · cenário · ambiente · esperado · obtido · evidência anonimizada**. Sem evidência, usar “pendente de validação”.

## 6. Fontes de apoio

- [Documentação técnica](../../DOCUMENTACAO.md): implementação e infraestrutura.
- [Plano dos 42 tópicos](PLANO_42_TOPICOS_ATE_2026-10-30.md): pendências e validações registradas.
- [Atividade da parte 2](RESUMO_ATIVIDADE_PARTE_2_2026-09-13.md): telas × casos de uso, diagramas e burndown.
- [Modelo de dados](../../docs/MODELO_DADOS.md): base para classes, DER e dicionário; não é conferência do banco remoto.

Compartilhar documentação e capturas fictícias, sem `.env`, credenciais, banco de usuários ou documentos de identidade.
