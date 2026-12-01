import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {TYPES,newExercise,checkAnswer} from '../js/exercises.js';
import {BLOCKS,TOOLS} from '../js/catalog.js';
import {PROFUNDIZACION_G} from '../js/theory-g-data.js';
import {COTEJO_M} from '../js/trazabilidad-m.js';
import {EVIDENCIA_L,renderEvidenceL} from '../js/trazabilidad-l.js';
const read=name=>readFileSync(new URL('../auditorias/datos/auditoria_M/'+name,import.meta.url),'utf8').replace(/^\ufeff/,'');
const table=name=>read(name).trim().split(/\r?\n/);
const oracle=JSON.parse(read('ORACULOS_M.json'));
const summary=JSON.parse(read('RESUMEN_M.json'));
for(const type of TYPES){
 test(`M ficha de procedencia individual conservada: ${type.id}`,()=>{
  const linked=Boolean(type.sourcePage);
  assert.equal(Boolean(COTEJO_M[type.id]),linked);
  if(linked){
   assert.equal(COTEJO_M[type.id].literal,false);
   assert.match(COTEJO_M[type.id].estado, /COTEJAD|REVISAD|VISUAL|MODELO|TOPOLOGÍA|PARCIAL|HEREDAD|DATOS|ORIGINAL|ADAPTAD|FÓRMULAS|ESQUEMA|EVIDENCIA/);
   const html=renderEvidenceL(type.id,x=>x.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;'));
   assert.match(html,/Auditoría incremental M/);
   assert.match(html,/no se certifica coincidencia literal/);
   assert.match(html,/<details class="evidencia-l"><summary>/);
  }
 });
}
for(let f=1;f<=52;f++){
 test(`M continuidad de familia ${String(f).padStart(2,'0')}`,()=>{
  const id=`L-F${String(f).padStart(2,'0')}`;
  const related=Object.values(COTEJO_M).filter(x=>x.familia===id);
  assert.ok(related.length>0,`familia sin fichas: ${id}`);
  assert.ok(related.every(x=>x.literal===false));
 });
}
for(const [family,checks] of Object.entries(oracle)){
 for(const [id,expected] of Object.entries(checks)){
  test(`M recálculo independiente y autocorrección ${family}/${id}`,()=>{
   const ex=newExercise(id,0);
   const correct=typeof expected==='number'
     ?Math.abs(Number(ex.answer)-expected)<=Math.max(.00005,Math.abs(expected)*1e-6)
     :String(ex.answer)===expected;
   assert.ok(correct,`${id}: resultado ${ex.answer}; referencia ${expected}`);
   assert.ok(checkAnswer(ex,String(expected)).correct);
   assert.equal(COTEJO_M[id].familia,family);
  });
 }
}
for(let block=1;block<=13;block++){
 test(`M bibliografía de apoyo y autoría editorial del bloque ${block}`,()=>{
  assert.ok(Array.isArray(PROFUNDIZACION_G[block]));
  assert.ok(PROFUNDIZACION_G[block].length>0);
 });
}
test('M integridad de manifiestos separados: 52/192/68/42/492',()=>{
 assert.equal(table('FAMILIAS_52_M.csv').length,53);
 assert.equal(table('TIPOS_192_M.csv').length,193);
 assert.equal(table('BIBLIOGRAFIA_68_M.csv').length,69);
 assert.equal(table('HOJAS_COTEJADAS_M.csv').length,43);
 assert.equal(table('INTEGRIDAD_492_M.csv').length,493);
 assert.equal(Object.keys(COTEJO_M).length,153);
 assert.equal(BLOCKS.length,13);assert.equal(TOOLS.length,60);assert.equal(TYPES.length,192);
 assert.equal(Object.values(PROFUNDIZACION_G).reduce((s,a)=>s+a.length,0),68);
 assert.equal(summary.citas_literalmente_acreditadas,0);
 assert.equal(summary.familias_pendientes_inspeccionadas_en_esta_pasada,42);
 assert.equal(summary.equivalencia_literal_integral,false);
 assert.equal(summary.inventario_discrepancias.length,0);
});
test('M el registro de 492 archivos acredita integridad, no validación científica',()=>{
 const s=read('INTEGRIDAD_492_M.csv');
 assert.ok(s.includes('PENDIENTE'));
 assert.ok(!s.includes(',NO,'));
 assert.equal(s.split('\n').filter(Boolean).length,493);
});
test('M SW incorpora módulo de auditoría y conserva ruta de versiones antiguas',()=>{
 const sw=readFileSync(new URL('../sw.js',import.meta.url),'utf8');
 assert.match(sw,/techcalc-v115m-20261129/);
 assert.match(sw,/const VERSION='techcalc-v115[a-z]{1,2}-2026[0-9]+'/);
 assert.match(sw,/\.\/js\/trazabilidad-m\.js/);
 assert.ok(existsSync(new URL('../js/trazabilidad-m.js',import.meta.url)));
 assert.match(readFileSync(new URL('../js/storage.js',import.meta.url),'utf8'),/techcalc\.v101\./);
});
