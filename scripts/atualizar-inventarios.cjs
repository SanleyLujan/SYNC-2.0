// Gera documentação estática; não carrega .env, módulos da aplicação ou banco.
const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');
const ts = require('../backend/node_modules/typescript');
const root = path.resolve(__dirname, '..');
const revision = process.argv[2] || new Intl.DateTimeFormat('pt-BR', { timeZone: 'America/Sao_Paulo' }).format(new Date());
const base = cp.execFileSync('git', ['rev-parse', '--short', 'HEAD'], { cwd: root, encoding: 'utf8' }).trim();
const rel = p => path.relative(root, p).replaceAll('\\', '/');
const read = p => fs.readFileSync(p, 'utf8');
const write = (p, s) => fs.writeFileSync(path.join(root, p), s.trimEnd() + '\n', 'utf8');
const walk = p => fs.readdirSync(p, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(p, e.name)) : [path.join(p, e.name)]).sort();
const source = p => ts.createSourceFile(p, read(p), ts.ScriptTarget.Latest, true, p.endsWith('.tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
const decorators = n => ts.canHaveDecorators(n) ? (ts.getDecorators(n) || []) : [];
const decName = d => ts.isCallExpression(d.expression) ? d.expression.expression.getText() : d.expression.getText();
const dec = (n, name) => decorators(n).find(d => decName(d) === name);
const args = d => d && ts.isCallExpression(d.expression) ? d.expression.arguments : [];
const literal = n => n && ts.isStringLiteralLike(n) ? n.text : '';
const cell = s => String(s || '—').replaceAll('|', '&#124;').replace(/\s+/g, ' ');
const link = p => `[${rel(p)}](../${rel(p)})`;
const imports = sf => {
  const result = new Map();
  for (const n of sf.statements) {
    if (!ts.isImportDeclaration(n) || !n.importClause || !n.moduleSpecifier.text.startsWith('.')) continue;
    const target = path.resolve(path.dirname(sf.fileName), n.moduleSpecifier.text);
    const resolved = [target + '.ts', target + '.tsx', path.join(target, 'index.ts')].find(p => fs.existsSync(p));
    if (!resolved) continue;
    if (n.importClause.name) result.set(n.importClause.name.text, resolved);
    const bindings = n.importClause.namedBindings;
    if (bindings && ts.isNamedImports(bindings)) for (const item of bindings.elements) result.set(item.name.text, resolved);
  }
  return result;
};
const backend = walk(path.join(root, 'backend/src')).filter(p => p.endsWith('.ts'));
const screens = walk(path.join(root, 'mobile/src/screens')).filter(p => p.endsWith('.tsx'));
const migrations = backend.filter(p => /\/migrations\/\d/.test(p.replaceAll('\\', '/')));
const entities = [];
const controllers = [];
const gateways = [];
for (const file of backend.filter(p => !/\.(spec|test)\.ts$/.test(p))) {
  const sf = source(file);
  for (const n of sf.statements.filter(ts.isClassDeclaration)) {
    if (dec(n, 'Entity')) entities.push({ file, node: n, table: literal(args(dec(n, 'Entity'))[0]) || n.name.text });
    if (dec(n, 'Controller')) controllers.push({ file, node: n, prefix: literal(args(dec(n, 'Controller'))[0]) });
    if (dec(n, 'WebSocketGateway')) gateways.push({ file, node: n });
  }
}
const modules = new Set();
const mountedControllers = new Set();
function visitModule(file) {
  if (modules.has(file)) return;
  modules.add(file);
  const sf = source(file);
  const local = imports(sf);
  for (const cls of sf.statements.filter(ts.isClassDeclaration)) {
    const metadata = args(dec(cls, 'Module'))[0];
    if (!metadata || !ts.isObjectLiteralExpression(metadata)) continue;
    for (const prop of metadata.properties) {
      if (!ts.isPropertyAssignment(prop) || !ts.isArrayLiteralExpression(prop.initializer)) continue;
      if (prop.name.getText() === 'controllers') {
        for (const name of prop.initializer.elements) {
          const target = local.get(name.getText()) || (sf.statements.some(n => ts.isClassDeclaration(n) && n.name?.text === name.getText()) ? file : null);
          if (target) mountedControllers.add(target + '#' + name.getText());
        }
      }
      if (prop.name.getText() === 'imports') {
        for (const name of prop.initializer.elements) if (local.has(name.getText())) visitModule(local.get(name.getText()));
      }
    }
  }
}
visitModule(path.join(root, 'backend/src/app.module.ts'));
const httpNames = new Set(['Get', 'Post', 'Put', 'Patch', 'Delete', 'Head', 'Options', 'All']);
let routeCount = 0;
const routeSections = controllers.map(c => {
  const mounted = mountedControllers.has(c.file + '#' + c.node.name.text);
  const guards = decorators(c.node).filter(d => decName(d) === 'UseGuards').map(d => args(d).map(x => x.getText()).join(', ')).join(', ') || 'Por método/serviço';
  const rows = [];
  for (const m of c.node.members) for (const d of decorators(m).filter(d => httpNames.has(decName(d)))) {
    if (mounted) routeCount++;
    const routeArg = args(d)[0];
    const paths = routeArg && ts.isArrayLiteralExpression(routeArg) ? routeArg.elements.map(literal) : [literal(routeArg)];
    for (const sub of paths) rows.push(`| ${decName(d).toUpperCase()} | \`/${[c.prefix, sub].filter(Boolean).join('/').replace(/^\/+|\/+$/g, '')}\` | \`${m.name.getText()}\` |`);
  }
  return `### ${c.node.name.text}\n\nFonte: ${link(c.file)}. **${mounted ? 'Módulo montado' : 'Legado: módulo não montado'}**. Guards de classe: ${guards}.\n\n| Método | Caminho | Handler |\n|---|---|---|\n${rows.join('\n')}`;
});
const navigation = walk(path.join(root, 'mobile/src/navigation')).filter(p => p.endsWith('.tsx'));
const entries = new Map();
let navCount = 0;
for (const file of navigation) {
  const sf = source(file), local = imports(sf);
  function visit(n) {
    if ((ts.isJsxSelfClosingElement(n) || ts.isJsxOpeningElement(n)) && n.tagName.getText().endsWith('.Screen')) {
      navCount++;
      const attrs = n.attributes.properties;
      const name = attrs.find(a => a.name?.getText() === 'name');
      const component = attrs.find(a => a.name?.getText() === 'component');
      const expression = component?.initializer && ts.isJsxExpression(component.initializer) ? component.initializer.expression : null;
      const componentName = expression ? expression.getText().replace(/\s+as\s+any$/, '') : '';
      const target = local.get(componentName);
      if (target) entries.set(target, [...(entries.get(target) || []), `${path.basename(file)}: ${literal(name?.initializer)}`]);
    }
    ts.forEachChild(n, visit);
  }
  visit(sf);
}
const specials = {
  'Auth/ResetPasswordScreen.tsx': 'Ramo de redefinição por link em mobile/App.tsx',
  'Auth/VerifyEmailScreen.tsx': 'Ramo de confirmação legada em mobile/App.tsx',
  'Auth/StravaLandingWeb.tsx': 'Componente de apresentação usado por WelcomeScreen na web',
  'Live/LiveViewScreen.tsx': 'Link autorizado /live/:token em mobile/App.tsx',
};
const tracked = cp.execFileSync('git', ['ls-files', '-z'], { cwd: root, encoding: 'utf8' }).split('\0').filter(Boolean);
const counts = {};
for (const file of tracked.filter(p => /^(backend|mobile)\//.test(p) && /\.(ts|tsx|js|cjs|sql)$/.test(p))) {
  const ext = path.extname(file);
  const item = counts[ext] ||= { files: 0, bytes: 0 };
  item.files++; item.bytes += fs.statSync(path.join(root, file)).size;
}
const testCount = [...backend, ...walk(path.join(root, 'mobile/src'))].filter(p => /\.(spec|test)\.tsx?$/.test(p)).length;
const totals = Object.values(counts).reduce((a, c) => ({ files: a.files + c.files, bytes: a.bytes + c.bytes }), { files: 0, bytes: 0 });
const typed = ['.ts', '.tsx'].reduce((a, ext) => ({ files: a.files + (counts[ext]?.files || 0), bytes: a.bytes + (counts[ext]?.bytes || 0) }), { files: 0, bytes: 0 });
const stats = { base, screens: screens.length, navigationRecords: navCount, entities: entities.length, migrations: migrations.length, testFiles: testCount, controllers: controllers.length, mountedControllers: controllers.filter(c => mountedControllers.has(c.file + '#' + c.node.name.text)).length, httpDecorators: routeCount, modules: modules.size, codeFiles: totals.files, typedFiles: typed.files, typedPercent: +(100 * typed.files / totals.files).toFixed(1), typedBytesPercent: +(100 * typed.bytes / totals.bytes).toFixed(1) };
write('docs/INVENTARIO_TECNICO.md', `# Inventário técnico do SYNC

**Revisão:** ${revision}. **Base Git:** \`${base}\`, acrescida da árvore local inspecionada. Gerado por [atualizar-inventarios.cjs](../scripts/atualizar-inventarios.cjs).

Extração estática por AST TypeScript. O estado funcional está na [matriz de requisitos](../IMPLEMENTACOES_REQUISITOS.md); contagens de arquivos e rotas não representam percentuais de entrega. Nenhum banco ou servidor remoto é acessado pelo gerador.

## Critério de contagem

- **${stats.screens} arquivos de telas** e **${stats.navigationRecords} registros de navegação**, incluindo reutilizações e navegadores.
- **${stats.controllers} controllers**, **${stats.mountedControllers} montados** por ${stats.modules} módulos locais alcançados a partir de AppModule; **${stats.httpDecorators} decorators HTTP** montados. Um decorator pode declarar mais de um caminho.
- **${stats.entities} classes TypeORM**, **${stats.migrations} migrations** e **${stats.testFiles} arquivos de testes**.
- TypeScript/TSX: **${stats.typedFiles} de ${stats.codeFiles} arquivos de código (${stats.typedPercent.toFixed(1).replace('.', ',')}%)** e **${stats.typedBytesPercent.toFixed(1).replace('.', ',')}% dos bytes**. Medição dos arquivos versionados em backend/mobile, incluindo testes/scripts/SQL; exclui dependências, builds, documentação e JSON.

| Extensão | Arquivos | Bytes |
|---|---:|---:|
${Object.entries(counts).sort().map(([ext, c]) => `| ${ext} | ${c.files} | ${c.bytes} |`).join('\n')}

## API REST

Prefixos abaixo vêm dos controllers. Não acrescentar outro /api. Guards de método e verificações de propriedade, bloqueio, conta ativa, token de live e administração também estão nos handlers e serviços.

${routeSections.join('\n\n')}

## WebSockets

${gateways.map(g => `- **${g.node.name.text}** — ${link(g.file)}. Eventos recebidos: ${g.node.members.flatMap(m => decorators(m).filter(d => decName(d) === 'SubscribeMessage').map(d => `\`${literal(args(d)[0])}\``)).join(', ')}.`).join('\n')}

Namespaces /tracking e /chat. Chat inclui heartbeat de presença com expiração de 45 segundos; o endpoint de presença é restrito a matches válidos e sem bloqueio. Live exige token de compartilhamento para o observador.

## Telas e pontos de entrada

| Arquivo de tela | Registro/ponto de entrada identificado |
|---|---|
${screens.map(p => `| ${link(p)} | ${cell(entries.get(p)?.join('; ') || specials[rel(p).replace('mobile/src/screens/', '')] || 'Código sem entrada na navegação ativa; fora do escopo funcional entregue')} |`).join('\n')}

## Migrations

${migrations.map(p => `- ${link(p)}`).join('\n')}

Migrations incrementais evoluem uma base existente. Para banco novo, seguir [provisionamento](../DOCUMENTACAO.md#operacao-e-recuperacao). Presença da migration no Git não é um relatório de execução remota.

## Regeneração

Na raiz do repositório, após instalar as dependências do backend:

\`\`\`bash
node scripts/atualizar-inventarios.cjs
\`\`\`

O script atualiza este inventário e o [modelo de dados](MODELO_DADOS.md). Revise o diff antes de publicar.
`);
write('docs/MODELO_DADOS.md', `# Modelo de dados do SYNC

**Revisão:** ${revision}. **Base Git:** \`${base}\`, acrescida da árvore local inspecionada. Extração das **${entities.length} classes TypeORM** por [atualizar-inventarios.cjs](../scripts/atualizar-inventarios.cjs).

## Como interpretar

Classe e tabela são identificadas separadamente. Tipos TypeScript, tipos físicos e opções dos decorators estão preservados. PKs/FKs/índices adicionais das [migrations](INVENTARIO_TECNICO.md#migrations) completam o modelo; a extração não consulta o schema de produção.

Campos JSON/arrays não criam entidades próprias. Campos *_id sem relação declarada não comprovam FK física. \`select: false\` restringe a seleção padrão, sem criptografar o valor. \`inactiveAt\` participa da retenção de conteúdo de contas desativadas; não é uma data de exclusão física automática.

Stories e assinaturas são código fora do fluxo entregue, preservado no modelo ORM. Missões usam o ledger gamification_rewards; o catálogo de conquistas é código e seus desbloqueios ficam em user_achievements. Metas são campos de activities. Não criar tabelas fictícias para esses catálogos.

## Visão das tabelas

| Classe | Tabela | Fonte |
|---|---|---|
${entities.map(e => `| ${e.node.name.text} | ${e.table} | ${link(e.file)} |`).join('\n')}

## Dicionário completo

${entities.map(e => `### ${e.node.name.text} — ${e.table}\n\nFonte: ${link(e.file)}.\n\n${decorators(e.node).filter(d => decName(d) !== 'Entity').length ? 'Restrições de classe: ' + decorators(e.node).filter(d => decName(d) !== 'Entity').map(d => '\`' + cell(d.getText()) + '\`').join('; ') + '.\n\n' : ''}| Propriedade | Tipo TypeScript | Mapeamento declarado |\n|---|---|---|\n${e.node.members.filter(m => ts.isPropertyDeclaration(m) && decorators(m).length).map(m => `| \`${cell(m.name.getText())}\` | \`${cell(m.type?.getText())}\` | ${decorators(m).map(d => '\`' + cell(d.getText()) + '\`').join('<br>')} |`).join('\n')}`).join('\n\n')}

## Conferência do banco implantado

Para um DER físico, comparar tabelas, colunas, constraints, índices e migrations aplicadas mediante exportação somente de estrutura. Usar os dados sintéticos do TCC; o dicionário não contém registros de usuários nem credenciais. Os diagramas acadêmicos podem declarar um recorte menor do que o modelo ORM, como o recorte sem stories.
`);
console.log(JSON.stringify(stats, null, 2));
