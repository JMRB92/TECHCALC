import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {newExercise,TYPES,checkAnswer} from '../js/exercises.js';
import {BLOCKS,TOOLS} from '../js/catalog.js';
import {SOURCE_TTT_172} from '../js/repository-exercises-d.js';
import {buildExercisePrintSheet} from '../js/print.js';
import {FAMILIAS_AD,familyForAD,scientificOracleAD,sourceRowsAD,renderScientificAD,printSourceComparisonAD} from '../js/cotejo-ad.js';
const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function close(a,b){assert.equal(typeof a,'number');assert.ok(Math.abs(a-b)<1e-8*Math.max(1,Math.abs(b)),`${a} vs ${b}`);}
test('AD mantiene exactamente 8 familias, 41 tipos distintos y el catálogo 13/60/192',()=>{
 assert.equal(FAMILIAS_AD.length,8);const ids=FAMILIAS_AD.flatMap(x=>x.ids);assert.equal(ids.length,41);assert.equal(new Set(ids).size,41);
 assert.equal(BLOCKS.length,13);assert.equal(TOOLS.length,60);assert.equal(TYPES.length,192);
 for(const id of ids)assert.ok(TYPES.some(t=>t.id===id),id);
});
for(const f of FAMILIAS_AD){
 test(`AD familia documental ${f.id} mantiene páginas, alcance y resultados reservados`,()=>{
  assert.ok(f.pages&&f.leaves&&f.problem>0&&f.model);
  assert.equal(sourceRowsAD(f).length,f.id==='B6-P2'?7:f.ids.length+(f.id==='B5-P20'?2:0));
  for(const kind of f.ids){
   assert.equal(familyForAD(kind)?.id,f.id);
   const ex=newExercise(kind,0);
   const before=renderScientificAD(kind,esc,false,0);
   assert.match(before,/Referencia contrastada/);assert.doesNotMatch(before,/<table>/);
   const revealed=renderScientificAD(kind,esc,true,0);
   assert.match(revealed,/<table>/);assert.match(revealed,/Resultados independientes/);
   assert.match(printSourceComparisonAD(ex,esc),/Contraste integral de la familia/);
   const printable=buildExercisePrintSheet(ex,{reveal:false});assert.doesNotMatch(printable,/Contraste integral de la familia/);
   const printableRevealed=buildExercisePrintSheet(ex,{reveal:true});assert.match(printableRevealed,/Contraste integral de la familia/);
   const adapted=newExercise(kind,1);
   assert.doesNotMatch(renderScientificAD(kind,esc,true,adapted.seed),/<table>/);
   assert.match(printSourceComparisonAD(adapted,esc),/Datos adaptados/);
  }
 });
}
for(const f of FAMILIAS_AD.filter(f=>f.id!=='B6-P2')){
 for(const id of f.ids){
  test(`AD oráculo independiente ${f.id} · ${id}`,()=>{
   const original=newExercise(id,0);const map=scientificOracleAD(f.id);
   const expected=map[id.slice('libro-d-'.length)];
   close(original.answer,expected);assert.equal(checkAnswer(original,String(original.answer)).correct,true);
   for(const seed of [1,2,3,4,7,8,11]){
    const ex=newExercise(id,seed);
    assert.equal(checkAnswer(ex,String(ex.answer)).correct,true);
    if(seed%4===0)close(ex.answer,expected);
   }
  });
 }
}
for(const id of FAMILIAS_AD.find(f=>f.id==='B6-P2').ids){
 test(`AD TTT fuente independiente 7 isotermas · ${id}`,()=>{
  const oracle=scientificOracleAD('B6-P2');assert.equal(oracle.rows.length,7);
  for(const [i,row] of oracle.rows.entries()){
   const [T,start,end]=SOURCE_TTT_172[i];assert.deepEqual([row.T,row.start,row.end],[T,start,end]);
   close(row.delta,end-start);close(row.logStart,Math.log10(start));assert.ok(start<end);
  }
  const ex=newExercise(id,0);assert.equal(checkAnswer(ex,String(ex.answer)).correct,true);
  if(id.endsWith('tiempo-inicio'))close(ex.answer,1.58);
  if(id.endsWith('tiempo-fin'))close(ex.answer,8.91);
 });
}
test('AD la familia Fe-C p.164 separa resultado calculado de redondeos y rótulo editorial',()=>{
 const o=scientificOracleAD('B5-P20');close(o.cemtotal20,100*(1.2-.02)/(6.67-.02));
 assert.ok(o.cemtotal20>17.74&&o.cemtotal20<17.75);
 const rendered=renderScientificAD('libro-d-cemtotal20',esc,true,0);
 assert.match(rendered,/17,76/);assert.match(rendered,/0,022/);assert.match(rendered,/17,74436/);
 close(o.cemeut20+o.cem20,o.cemtotal20);close(o.aus20+o.cem20,100);
});
test('AD familia eutéctica conserva composición 4,30 y separa masas derivadas',()=>{
 const o=scientificOracleAD('B5-P21');close(o.cem21+o.aus21,100);
 close(o.cem21+o.pro21,o['cem2-21']);
 for(const id of FAMILIAS_AD.find(f=>f.id==='B5-P21').ids){
  for(const seed of [1,2,3]){const ex=newExercise(id,seed);assert.match(ex.prompt,/4,30 % C/);assert.equal(ex.unit,'g');}
 }
});
test('AD comprueba la raíz físicamente admisible del motor mixto',()=>{
 const o=scientificOracleAD('B4-P13'),U=150,R=.3,P=2400;
 close(R*o.raiz13**2-U*o.raiz13+P,0);
 assert.ok(o.raiz13<20);assert.ok(o.e13>140);
 assert.ok(o.eta13>70&&o.eta13<80);
});
test('AD integración PWA y conservación del espacio de datos y rutas de impresión',()=>{
 const sw=readFileSync(new URL('../sw.js',import.meta.url),'utf8');const assets=JSON.parse(sw.match(/const ASSETS=(\[[^;]+\]);/)[1]);
 assert.equal(new Set(assets).size,assets.length);assert.ok(assets.includes('./js/cotejo-ad.js'));
 assert.match(sw,/PREVIOUS_VERSION='techcalc-v115bb-20261208'/);assert.match(sw,/VERSION='techcalc-v115ba-20261207'/);
 for(const file of assets)if(file!=='./')assert.ok(existsSync(new URL('../'+file.slice(2),import.meta.url)),file);
 assert.match(readFileSync(new URL('../js/storage.js',import.meta.url),'utf8'),/techcalc\.v101\./);
 assert.match(readFileSync(new URL('../js/app.js',import.meta.url),'utf8'),/renderScientificAD\(ex\.kind/);
 assert.match(readFileSync(new URL('../js/print.js',import.meta.url),'utf8'),/printSourceComparisonAD/);
});
