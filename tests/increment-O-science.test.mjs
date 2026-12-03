import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {TYPES,newExercise,checkAnswer} from '../js/exercises.js';
import {BLOCKS,TOOLS} from '../js/catalog.js';
import {COTEJO_N} from '../js/trazabilidad-n.js';
import {COTEJO_O,renderEvidenceO} from '../js/trazabilidad-o.js';
const read=(file)=>readFileSync(new URL('../auditorias/datos/auditoria_O/'+file,import.meta.url),'utf-8').replace(/^\ufeff/,'');
const manifest=read('PRIORITARIOS_14_COTEJO_O.csv');
const summary=JSON.parse(read('RESUMEN_O.json'));
const ids=['libro-mux2','libro-mux4','libro-d-fem','libro-d-raiz13','libro-d-e13','libro-d-eta13','libro-d-par13','libro-d-tiempo-inicio','libro-d-situacion','libro-d-familia','libro-e-b7-ratio','libro-e-b8-single-force-ideal','libro-e-b9-area','libro-f-b12-prony-peso'];
const close=(a,b,tol=1e-8)=>Math.abs(a-b)<=tol*Math.max(1,Math.abs(b));
function independent(id){
 switch(id){
  case 'libro-mux2':return [0,1][1];
  case 'libro-mux4':return [0,1,1,0][parseInt('10',2)];
  case 'libro-d-fem':return (2/2)*700*1500*(600000/1e8)/60;
  case 'libro-d-raiz13':return (150-Math.sqrt(150**2-4*.3*2400))/(2*.3);
  case 'libro-d-e13':return 150-.3*independent('libro-d-raiz13');
  case 'libro-d-eta13':return 100*2400/(150*(independent('libro-d-raiz13')+150/30));
  case 'libro-d-par13':return 2400/(2*Math.PI*1000/60);
  case 'libro-d-tiempo-inicio':return 1.58;
  case 'libro-d-situacion':return 3>1.58&&3<8.91?'ENTRE':'ERROR';
  case 'libro-d-familia':return 600>540&&600<727?'PERLITA':'ERROR';
  case 'libro-e-b7-ratio':return 30/10;
  case 'libro-e-b8-single-force-ideal':return 8e5*Math.PI*(.03)**2/4-50;
  case 'libro-e-b9-area':return Math.PI*(45**2)/4;
  case 'libro-f-b12-prony-peso':return .87*9.81;
  default:throw Error(`Sin oráculo: ${id}`);
 }
}
for(const id of ids){
 test(`O contraste numérico independiente y fuente parcial: ${id}`,()=>{
  const e=newExercise(id,0);const expected=independent(id);
  assert.ok(e&&COTEJO_O[id]&&COTEJO_N[id]);
  assert.equal(checkAnswer(e,String(e.answer)).correct,true);
  if(typeof expected==='number')assert.ok(close(Number(e.answer),expected,2e-7),`${id}: motor ${e.answer} vs independiente ${expected}`);
  else assert.equal(e.answer,expected);
  assert.ok(e.sourcePage);
  assert.equal(COTEJO_O[id].literal,false);
  assert.match(renderEvidenceO(id,s=>s),/No se certifica una transcripción literal completa/);
  assert.match(manifest,new RegExp(id));
 });
}
test('O conjunto prioritario exacto de 14, sin duplicados ni falsa certificación',()=>{
 assert.equal(ids.length,14);assert.equal(new Set(ids).size,14);
 assert.deepEqual(new Set(Object.keys(COTEJO_O)),new Set(ids));
 assert.ok(Object.values(COTEJO_O).every(x=>x.literal===false));
 assert.equal(summary.prioritarios_revisados,14);
 assert.equal(summary.tipos_literalmente_certificados,0);
 assert.equal(summary.paginas_con_validacion_cientifica_integral,0);
});
test('O: incongruencia matemática de la raíz impresa en el libro',()=>{
 const ia=independent('libro-d-raiz13');
 assert.ok(close(.3*ia**2-150*ia+2400,0));
 assert.ok(Math.abs(.3*16.67**2-150*16.67+2400)>17);
 assert.ok(close(independent('libro-d-e13'),2400/ia));
 assert.ok(Math.abs(independent('libro-d-e13')-144)>1);
 assert.ok(Math.abs(independent('libro-d-eta13')-73.83)>.4);
 assert.ok(close(independent('libro-d-par13'),22.92,.0001));
});
test('O inventarios completos 13/60/192/153/52/68/216/492',()=>{
 assert.equal(BLOCKS.length,13);assert.equal(TOOLS.length,60);assert.equal(TYPES.length,192);
 assert.equal(Object.keys(COTEJO_N).length,153);
 assert.equal(summary.referenciados,153);assert.equal(summary.generados,39);
 assert.equal(summary.paginas_tecnicamente_renderizadas,216);
 assert.equal(summary.archivo_historico_entradas,492);
 assert.equal(summary.referencias_bibliograficas,68);
 assert.equal(summary.duplicados_exactos_adicionales,166);
 for(const [f,n] of [['TIPOS_192_TRAZABILIDAD_O.csv',193],['FAMILIAS_52_O.csv',53],['BIBLIOGRAFIA_68_O.csv',69],['HOJAS_216_REVISION_O.csv',217],['HISTORICO_492_INTEGRIDAD_O.csv',493],['PRIORITARIOS_14_COTEJO_O.csv',15]]){
  assert.ok(read(f).trim().split(/\r?\n/).length>=n,f);
 }
});
test('O PWA: versión nueva, trazabilidad precargada, sin alterar claves de almacenamiento',()=>{
 const sw=readFileSync(new URL('../sw.js',import.meta.url),'utf8');
 assert.match(sw,/techcalc-v115o-20261130/); // O persiste en el historial tras migraciones
 assert.match(sw,/const VERSION='techcalc-v115[a-z]{1,2}-2026[0-9]{4}'/); // versión activa futura válida
 assert.match(sw,/\.\/js\/trazabilidad-o\.js/);
 const storage=readFileSync(new URL('../js/storage.js',import.meta.url),'utf8');
 assert.match(storage,/techcalc\.v101\./);
 assert.match(readFileSync(new URL('../js/app.js',import.meta.url),'utf8'),/renderEvidenceO/);
 const assets=JSON.parse('['+sw.match(/const ASSETS=(\[[^;]+\]);/)[1].slice(1,-1)+']');
 for(const a of assets){if(a==='./')continue; assert.ok(existsSync(new URL('../'+a.replace(/^\.\//,''),import.meta.url)),a)}
});
