// Teste local para os fluxos deste repositório. Revise qualquer código externo antes de testá-lo.
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';
import vm from 'node:vm';
const file = p => new URL(p, import.meta.url);
const read = p => JSON.parse(readFileSync(file(p), 'utf8'));
const openFlow = name => {
  const f = read('workflows/' + name + '.json');
  const nodes = Object.fromEntries(f.nodes.map(n => [n.name,n]));
  assert.equal(f.active, false);
  assert.equal(Object.keys(nodes).length, f.nodes.length);
  for (const [key, ports] of Object.entries(f.connections)) {
    assert.ok(nodes[key]);
    ports.main.flat().forEach(e => assert.ok(nodes[e.node]));
  }
  for (const n of f.nodes) {
    assert.ok(!n.credentials);
    if (n.parameters.jsCode) new vm.Script('(function(){'+n.parameters.jsCode+'\n})');
  }
  const cfg = Object.fromEntries((nodes.Parametros?.parameters.assignments.assignments ?? []).map(a=>[a.name,a.value]));
  const memory = {};
  function run(label, items, refs={}, extra={}) {
    const all = rows => ({first:()=>rows[0], all:()=>rows});
    const data = {Parametros:[{json:cfg}], ...refs};
    const ctx = {$input:all(items), $:n=>all(data[n]), $getWorkflowStaticData:()=>memory, ...extra};
    const source = '(function(){'+nodes[label].parameters.jsCode+'\n})()';
    return vm.runInNewContext(source,ctx,{timeout:1500,contextCodeGeneration:{strings:false,wasm:false}});
  }
  function preview(output) {
    let html = output.html ?? nodes.HTML.parameters.html.replace(/\{\{\s*\$json\.(\w+)\s*\}\}/g,
      (_,key)=>{assert.ok(key in output,key); return output[key]});
    if (!/<html/i.test(html)) html='<!DOCTYPE html><html lang="pt-BR"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Relatório de laboratório</title></head><body>'+html+'</body></html>';
    html=html.replace(/<a\b[^>]*>/gi,'<span>').replace(/<\/a>/gi,'</span>')
      .replace(/<body[^>]*>/i,'$&<div style="text-align:center;color:#365369;padding:12px;font:12px Arial,sans-serif">Demonstração com dados fictícios · Links inativos</div>');
    assert.ok(!/\{\{|<script|<img|https?:\/\/|undefined|detalhe-interno-demo|SEGREDO-DEMO/i.test(html));
    if(process.argv.includes('--html')) writeFileSync(file('exemplos/'+name+'.html'),html);
    return html;
  }
  return {run, preview, cfg};
};

const {run,preview}=openFlow('fortigate');
const failures=read('exemplos/falhas.json');
const now=Date.parse('2025-01-15T15:00:00Z');
class Clock extends Date {static now(){return now}}
const normalize=body=>run('Normaliza',[{json:{body}}]);
assert.equal(normalize({ip:'N/A'}).length,0);
const rows=failures.map((v,i)=>({json:{...normalize(v)[0].json,alertado:false,evento_em:new Date(now-10000*(3-i)).toISOString()}}));
const refs={Normaliza:[rows[0]]};
const decide=items=>run('Avalia',items,refs,{Date:Clock});
const mark=rows.map(r=>({json:{...r.json,alertado:true}}));
assert.equal(decide([rows[0]])[0].json.enviar,true);
const first=decide(rows);
assert.equal(first[0].json.falhas,3);
assert.equal(first[0].json.usuarios.length,2);
assert.equal(run('Tem novidade?',first).length,1);
assert.equal(decide([mark[0],rows[1]])[0].json.enviar,false);
assert.equal(decide([mark[0],rows[2]])[0].json.enviar,true);
const diff={json:{...rows[1].json,origem:'admin'}};
assert.equal(decide([mark[0],diff])[0].json.enviar,true);
const old={json:{...rows[0].json,evento_em:new Date(now-3600000).toISOString()}};
assert.equal(decide([old])[0].json.enviar,false);
assert.equal(run('É o primeiro?',[],{'Verifica pendente':[{json:{id:1}}]}).length,0);
// Imita apenas os dois formatos de data usados no nó Montar.
const DateTime={fromMillis:ms=>({setZone:zone=>({toFormat:fmt=>{
  const str=new Intl.DateTimeFormat('pt-BR',{timeZone:zone,dateStyle:'short',timeStyle:'medium'}).format(new Date(ms)).replace(',','');
  return fmt.includes('yyyy')?str:str.replace(/\/\d{4}/,'');
}})})};
const card=run('Montar',first,{Avalia:first},{DateTime})[0].json;
const html=preview(card);
assert.ok(html.includes('conta-b') && html.includes('3 nos últimos'));
console.log('OK · correlação, repetição, troca de usuário e origem, janela e formatação');
