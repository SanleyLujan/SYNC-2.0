# Validação da atualização documental — 26/11/2026

## Base e origem das evidências

- **Relato funcional:** o responsável afirmou, nesta conversa em 26/11/2026, que as funcionalidades disponíveis estão funcionando no uso prático do app.
- **Código:** commit `890e867`, coincidente com a main remota consultada antes da publicação documental, e árvore local revisada. Já existiam alterações locais em matching e testes de retenção; foram preservadas e não integram o commit documental.
- **Inspeção:** controllers, serviços, navegação, telas, entidades, migrations, configuração de segurança, build e CI. Inventário/modelo regenerados por AST TypeScript.
- **Testes:** executados na árvore local, incluindo as alterações de código preexistentes. Os totais abaixo não são atribuídos exclusivamente ao commit `890e867` nem aos testes versionados por esta atualização documental.

## Resultados

| Verificação | Resultado |
|---|---|
| Backend Jest | **152 testes aprovados, 27 suítes**, execução serial com timeout de 30 s por teste/hook |
| Cliente Jest | **98 testes aprovados, 26 suítes** |
| TypeScript backend | Aprovado, sem erros |
| TypeScript cliente | Aprovado, sem erros |
| Políticas Vercel | Consistência aprovada pelo script sync-security-config.cjs --check |
| Inventário atual | 59 arquivos de tela, 73 registros de navegação, 40 classes ORM, 18 migrations, 53 arquivos de testes |
| API estática | 28 controllers, 27 montados, 174 decorators HTTP, incluindo controllers declarados nos arquivos de módulo |
| Matriz funcional | 36 identificadores RF-SYNC, em sequência e sem duplicação |
| Acompanhamento | 42 tópicos: 34 atendidos, 1 evolução de infraestrutura e 7 fora do escopo ativo |

A primeira execução do backend teve um timeout de preparação de banco de teste e bloqueio do ambiente ao conectar a 127.0.0.1 no teste HTTP. A repetição serial com timeout ampliado resolveu a preparação; a execução com permissão para conexão local aprovou todas as suítes. Não houve alteração no código para obter o resultado. O cliente apresentou aviso de depreciação da configuração isolatedModules do ts-jest, sem falhas.

O [resumo estruturado](evidencias/validacao-2026-11-26.json) registra comandos, totais e hashes dos resultados locais de teste. Não contém credenciais, dados de produção ou documentos pessoais.

## Conferência documental

O script [verificar-documentacao.cjs](../scripts/verificar-documentacao.cjs) verifica destinos/âncoras de links locais, inclusão dos destinos no pacote Git, fechamento de blocos Markdown, IDs de requisitos e numeração/contagem dos tópicos. Após preparar o commit, executar também com --index para conferir os arquivos incluídos no Git.

```bash
node scripts/atualizar-inventarios.cjs 26/11/2026
node scripts/verificar-documentacao.cjs
node scripts/verificar-documentacao.cjs --index
git diff --check
git diff --cached --check
```

O histórico de setembro/outubro foi preservado com aviso e destinos de links ajustados à nova pasta. Guias de configuração, gamificação, login Google, índices e material de segurança receberam atualização ou contextualização datada.

## Alcance

Esta atualização não alterou o comportamento do aplicativo, não executou implantação manual de runtime e não repetiu testes manuais autenticados em produção, GPS físico, carga/restore ou scans externos. Publicação automática pelos provedores tem acompanhamento separado. Os testes automáticos e a confirmação de uso têm origens distintas. PDFs/diagramas locais e o PDF histórico de segurança não foram reemitidos; o estado funcional vigente está nos Markdown atuais.

Datas de aceite individuais e equivalência completa dos RF01–RF40 do artigo não foram inventadas. A [matriz atual](../IMPLEMENTACOES_REQUISITOS.md) e o [guia do TCC](GUIA_TCC.md) explicam os identificadores documentais e sua conciliação com o trabalho acadêmico.
