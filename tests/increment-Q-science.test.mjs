import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {TYPES,newExercise,checkAnswer} from '../js/exercises.js';
import {BLOCKS,TOOLS} from '../js/catalog.js';
import {COTEJO_Q,renderEvidenceQ} from '../js/trazabilidad-q.js';
const base=new URL('../auditorias/datos/auditoria_Q/',import.meta.url);
const oracle=JSON.parse(readFileSync(new URL('ORACULOS_INDEPENDIENTES_66_Q.json',base),'utf-8'));
const summary=JSON.parse(readFileSync(new URL('RESUMEN_AUDITORIA_Q.json',base),'utf-8'));
const close=(a,b)=>Math.abs(a-b)<=1e-8*Math.max(1,Math.abs(b));
for(const [id,item] of Object.entries(oracle)){
 test(`Q cotejo independiente y autocorrección, base: ${id}`,()=>{
  const ex=newExercise(id,0);
  assert.ok(ex,id);
  const v=item.expected;
  if(typeof v==='number') assert.ok(close(Number(ex.answer),v),`${id}: TECHCALC=${ex.answer} vs independiente=${v}`);
  else assert.equal(String(ex.answer),v);
  assert.equal(checkAnswer(ex,String(ex.answer)).correct,true);
  assert.equal(ex.unit,item.unit,id);
  assert.ok(COTEJO_Q[id]);
  const evidence=renderEvidenceQ(id,s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;'));
  assert.match(evidence,/no certifica el enunciado literal/);
  assert.match(evidence,/ni autoriza la reproducción/);
 });
}
test('Q estructura 13/60/192, bibliografía y ausencia de certificaciones integrales nuevas',()=>{
 assert.equal(BLOCKS.length,13);
 assert.equal(TOOLS.length,60);
 assert.equal(TYPES.length,192);
 assert.equal(Object.keys(oracle).length,66);
 assert.equal(Object.keys(COTEJO_Q).length,66);
 assert.deepEqual(new Set(Object.keys(oracle)),new Set(Object.keys(COTEJO_Q)));
 assert.equal(summary.new_independent_partial_checks,66);
 assert.equal(summary.fully_verified_literal_exercises_new,0);
 assert.equal(summary.full_bibliography_verified_new,0);
 const csv=readFileSync(new URL('ESTADO_192_Q.csv',base),'utf8').trim().split(/\r?\n/);
 assert.equal(csv.length,193);
 const bib=readFileSync(new URL('BIBLIOGRAFIA_68_ESTADO_Q.csv',base),'utf8').trim().split(/\r?\n/);
 assert.equal(bib.length,69);
});
test('Q interpolación por tramos y regla de la palanca conservan suma de fases y monotonía',()=>{
 const get=id=>Number(newExercise(id,0).answer);
 for(const c of [10,30,50,70,90])assert.ok(get(`libro-d-liq-${c}`)>=get(`libro-d-sol-${c}`));
 assert.ok(close(get('libro-d-cem20')+get('libro-d-aus20'),100));
 assert.ok(close(get('libro-d-ferrita20')+get('libro-d-cemtotal20'),100));
 assert.ok(close(get('libro-d-cem21')+get('libro-d-aus21'),100));
 assert.ok(close(get('libro-d-cem21')+get('libro-d-pro21'),get('libro-d-cem2-21')));
});
test('Q Routh: frontera excluida y realimentación negativa',()=>{
 const get=id=>Number(newExercise(id,0).answer);
 assert.ok(get('libro-f-b11-k-min')<0 && get('libro-f-b11-k-max')>0);
 assert.ok(close(get('libro-f-b11-fila-s1'),(3*13-5)/3));
 assert.ok(close(get('libro-f-b11-bloques-lazo'),10/3.5));
 assert.ok(close(get('libro-f-b11-bloques-error'),1/3.5));
});
test('Q Prony y máquina térmica: balance sin confundir 2 y 4 tiempos',()=>{
 const get=id=>Number(newExercise(id,0).answer);
 const useful=get('libro-f-b12-prony-potencia'),indicated=get('libro-f-b12-prony-indicada');
 assert.ok(close(useful,indicated*.85));
 assert.ok(close(get('libro-f-b12-prony-perdidas'),indicated-useful));
 assert.ok(close(get('libro-f-b12-bomba-foco-caliente')+get('libro-f-b12-bomba-perdida'),1000+300));
});
test('Q corriente alterna: signo Q y φ, R sin reactancia y potencias coherentes',()=>{
 const get=id=>Number(newExercise(id,0).answer);
 for(const kind of ['rl','rc']) {
  const I=get(`libro-f-b13-${kind}-intensidad`);
  const P=get(`libro-f-b13-${kind}-potencia-activa`);
  assert.ok(close(P,I*I*10));
 }
 assert.equal(get('libro-f-b13-r-potencia-reactiva'),0);
 assert.ok(get('libro-f-b13-rl-potencia-reactiva')>0);
 assert.ok(get('libro-f-b13-rc-potencia-reactiva')<0);
 assert.ok(get('libro-f-b13-rl-desfase')>0);
 assert.ok(get('libro-f-b13-rc-desfase')<0);
});
test('Q PWA: preservación anterior, precarga Q y sin pérdida de claves persistentes',()=>{
 const sw=readFileSync(new URL('../sw.js',import.meta.url),'utf8');
 assert.match(sw,/techcalc-v115q-20261130/); // Q sigue documentada como versión histórica tras R
 assert.match(sw,/const VERSION='techcalc-v115[a-z]{1,2}-2026[0-9]{4}'/); // la versión activa debe evolucionar
 const assets=JSON.parse(sw.match(/const ASSETS=(\[[^;]+\]);/)[1]);
 assert.ok(assets.includes('./js/trazabilidad-q.js'));
 for(const f of assets){if(f==='./')continue;assert.ok(existsSync(new URL('../'+f.slice(2),import.meta.url)),f);}
 assert.match(readFileSync(new URL('../js/app.js',import.meta.url),'utf8'),/renderEvidenceQ\(ex\.kind,esc\)/);
 assert.match(readFileSync(new URL('../js/storage.js',import.meta.url),'utf8'),/techcalc\.v101\./);
 assert.match(readFileSync(new URL('../css/styles.css',import.meta.url),'utf8'),/\.evidencia-q summary:focus-visible/);
});
