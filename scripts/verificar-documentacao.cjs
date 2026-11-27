// Valida links locais, âncoras, blocos Markdown e integridade das matrizes.
const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');
const root = path.resolve(__dirname, '..');
const gitFiles = cp.execFileSync('git', ['ls-files', '-z'], {cwd:root, encoding:'utf8'}).split('\0').filter(Boolean);
const extra = [
  'MELHORIAS_FUTURAS.md', 'docs/README.md', 'docs/GUIA_TCC.md', 'docs/RESUMO_PARA_TCC.md',
  'docs/RESUMO_ATIVIDADE_PARTE_2.md', 'docs/INVENTARIO_TECNICO.md', 'docs/MODELO_DADOS.md',
  'docs/AJUSTES_PERFIL_LIKES_RETENCAO_2026-09-28.md', 'docs/VALIDACAO_DOCUMENTAL_2026-11-26.md',
  'documentacao-tcc/historico/README.md', 'documentacao-tcc/historico/PLANO_42_TOPICOS_ATE_2026-10-30.md',
  'documentacao-tcc/historico/GUIA_TCC_2026-09-11.md', 'documentacao-tcc/historico/RESUMO_PARA_TCC_2026-09-13.md',
  'documentacao-tcc/historico/RESUMO_ATIVIDADE_PARTE_2_2026-09-13.md',
  'scripts/atualizar-inventarios.cjs', 'scripts/verificar-documentacao.cjs', 'docs/evidencias/validacao-2026-11-26.json',
];
const packageFiles = new Set(gitFiles.concat(extra));
const files = [...packageFiles].filter(p=>p.endsWith('.md'));
const available = new Set(process.argv.includes('--index') ? gitFiles : packageFiles);
const errors = [];
const read = p=>fs.readFileSync(path.join(root,p),'utf8');
const slug = s=>s.toLowerCase().replace(/<[^>]*>/g,'').replace(/[^\p{L}\p{N}_\- ]/gu,'').replaceAll(' ','-');
function anchors(text) {
  const ids = new Set(), duplicates = new Map();
  for (const m of text.matchAll(/<a\s+id="([^"]+)"/g)) ids.add(m[1]);
  for (const m of text.matchAll(/^#{1,6}\s+(.+)$/gm)) {
    const id=slug(m[1].trim()), n=duplicates.get(id)||0;
    ids.add(id+(n?'-'+n:'')); duplicates.set(id,n+1);
  }
  return ids;
}
let checkedLinks=0;
for (const file of files) {
  if(!fs.existsSync(path.join(root,file))) { errors.push(file+': ausente'); continue; }
  if(!available.has(file)) errors.push(file+': não incluído no Git/índice');
  const raw=read(file), text=raw.replace(/^```[^\n]*\n[\s\S]*?^```\s*$/gm,'');
  if((raw.match(/^```/gm)||[]).length%2) errors.push(file+': bloco de código sem fechamento');
  for(const m of text.matchAll(/\[[^\]\n]*\]\(([^)\n]+)\)/g)) {
    const target=m[1].replace(/^<|>$/g,'').trim();
    if(/^(https?:|mailto:|data:|plugin:)/.test(target)) continue;
    const [url,hash]=target.split('#');
    const absolute=path.resolve(path.dirname(path.join(root,file)),decodeURIComponent(url||path.basename(file)));
    const relative=path.relative(root,absolute).replaceAll('\\','/');
    checkedLinks++;
    if(!fs.existsSync(absolute)||!available.has(relative)) { errors.push(file+': destino ausente do pacote: '+target); continue; }
    if(hash && relative.endsWith('.md') && !anchors(read(relative)).has(decodeURIComponent(hash))) errors.push(file+': âncora ausente: '+target);
  }
}
const requirements=[...read('IMPLEMENTACOES_REQUISITOS.md').matchAll(/^\| RF-SYNC-(\d{2}) \|/gm)].map(m=>+m[1]);
if(requirements.length!==36||requirements.some((n,i)=>n!==i+1))errors.push('Matriz RF-SYNC incompleta ou fora de ordem');
const topics=[...read('PLANO_CORRECOES_42_TOPICOS.md').matchAll(/^\| (\d+) \| (🟢|🔵|⚫) \|/gm)];
if(topics.length!==42||topics.some((m,i)=>+m[1]!==i+1))errors.push('Matriz dos 42 tópicos incompleta ou fora de ordem');
const colors=Object.fromEntries(['🟢','🔵','⚫'].map(c=>[c,topics.filter(m=>m[2]===c).length]));
if(colors['🟢']!==34||colors['🔵']!==1||colors['⚫']!==7)errors.push('Totais dos tópicos divergentes');
console.log(JSON.stringify({markdownFiles:files.length,checkedLocalLinks:checkedLinks,requirements:requirements.length,topics:topics.length,colors,errors},null,2));
if(errors.length)process.exitCode=1;
