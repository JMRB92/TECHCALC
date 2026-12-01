import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {TYPES,newExercise,checkAnswer} from '../js/exercises.js';
import {BLOCKS,TOOLS} from '../js/catalog.js';
import {COTEJO_P,renderEvidenceP} from '../js/trazabilidad-p.js';
const base=new URL('../auditorias/datos/auditoria_P/',import.meta.url);
const csv=(f)=>readFileSync(new URL(f,base),'utf-8').replace(/^\ufeff/,'');
const summary=JSON.parse(csv('RESUMEN_P.json'));
const close=(a,b)=>Math.abs(a-b)<1e-8*Math.max(1,Math.abs(b));
// Resultados independientes derivan de ecuaciones, no de las respuestas internas de TECHCALC.
const expected={
 'libro-not':'10','libro-nor':'1000','libro-nand':'1110','libro-xor':'0110','libro-xnor':'1001',
 'libro-bcd':'1001','libro-segmentos':'1111011',
 'libro-suma':(parseInt('10001',2)+parseInt('11011',2)).toString(2),
 'libro-sumador-s':String((1^1)^1),'libro-sumador-c':String((1&1)|(1&(1^1))),
 'libro-serie-r':4+5+1,'libro-serie-i':12/(4+5+1),'libro-serie-u':12/10*5,'libro-serie-q':12/10*3600,'libro-serie-p':12*12/10,
 'libro-paralelo-r':1/(1/5+1/10+1/5),'libro-paralelo-i':24*(1/5+1/10+1/5),'libro-paralelo-rama':24/10,'libro-paralelo-p':24*24*(1/5+1/10+1/5),
 'libro-mixto-r':1+100*25/(100+25)+3,'libro-mixto-i':24/(1+100*25/(100+25)+3),'libro-mixto-u':24/(1+100*25/(100+25)+3)*(100*25/(100+25)),
 'libro-d-pabs':230*15,'libro-d-pconv':220*15,'libro-d-eta-elec':100*(220*15)/(230*15),
 'libro-d-peje':220*15-250,'libro-d-eta-total':100*(220*15-250)/(230*15),'libro-d-pjoule':(230-220)*15,
 'libro-e-b7-output-1500':30*1500/3000,'libro-e-b7-output-675':10*(675/(0.9*500))
};
for(const [id,value] of Object.entries(expected)){
 test(`P nuevo oráculo, fuente visual parcial, autocorrección: ${id}`,()=>{
  const ex=newExercise(id,0); assert.ok(ex, id);
  assert.ok(COTEJO_P[id]);
  if(typeof value==='number') assert.ok(close(Number(ex.answer),value),`${id} ${ex.answer} != ${value}`);
  else assert.equal(String(ex.answer),value);
  assert.equal(checkAnswer(ex,String(ex.answer)).correct,true);
  assert.equal(COTEJO_P[id].literal,false);
  const evidence=renderEvidenceP(id,s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;'));
  assert.match(evidence,/no se ha certificado la transcripción literal completa/);
  assert.match(evidence,/no concede permisos de reproducción/);
 });
}
test('P totalidad 13/60/192 y 30 nuevos cotejos sin atribuciones falsas',()=>{
 assert.equal(BLOCKS.length,13);assert.equal(TOOLS.length,60);assert.equal(TYPES.length,192);
 assert.equal(Object.keys(COTEJO_P).length,30);
 assert.deepEqual(new Set(Object.keys(COTEJO_P)),new Set(Object.keys(expected)));
 assert.equal(summary.new_individual_scientific_evidence,30);
 assert.equal(summary.verified_literal_full_exercises,0);
 assert.equal(summary.fully_audited_book_pages,0);
});
test('P manifiestos acumulativos completos y licencias no atribuidas',()=>{
 for(const [f,min] of [['COTEJO_DIRECTO_30_TIPOS_P.csv',31],['TRAZABILIDAD_192_P.csv',193],['BIBLIOGRAFIA_68_P.csv',69],['HOJAS_216_ESTADO_P.csv',217],['HISTORICO_492_LICENCIAS_P.csv',493]]){
  assert.ok(csv(f).trim().split(/\r?\n/).length>=min,f);
 }
 assert.equal((csv('HISTORICO_492_LICENCIAS_P.csv').match(/NO REDISTRIBUIR SIN TITULARIDAD/g)||[]).length,492);
 assert.ok(!csv('BIBLIOGRAFIA_68_P.csv').includes('CERTIFICACIÓN LITERAL: SÍ'));
});
test('P precarga PWA, integridad de rutas y conservación de almacenamiento',()=>{
 const sw=readFileSync(new URL('../sw.js',import.meta.url),'utf8');
 assert.match(sw,/techcalc-v115q-20261130/); // Q sigue en el historial de versiones tras R
 assert.match(sw,/const VERSION='techcalc-v115[a-z]{1,2}-2026[0-9]{4}'/); // versión activa R
 assert.match(sw,/\.\/js\/trazabilidad-p\.js/);
 assert.match(readFileSync(new URL('../js/app.js',import.meta.url),'utf8'),/renderEvidenceP/);
 assert.match(readFileSync(new URL('../js/storage.js',import.meta.url),'utf8'),/techcalc\.v101\./);
 const assets=JSON.parse(sw.match(/const ASSETS=(\[[^;]+\]);/)[1]);
 for(const f of assets){if(f==='./')continue;assert.ok(existsSync(new URL('../'+f.replace(/^\.\//,''),import.meta.url)),f)}
});
test('P cruces físicos adicionales y precauciones de redondeo',()=>{
 const series=(4+5+1),parallel=1/(1/5+1/10+1/5),mixed=1+100*25/(100+25)+3;
 assert.equal(series,10); assert.equal(parallel,2); assert.equal(mixed,24);
 assert.ok(close((12/series)*series,12));
 assert.ok(close((24/parallel),24/5+24/10+24/5));
 assert.ok(close((230*15),220*15+150));
 assert.ok(close((220*15),3050+250));
 assert.ok(close(100*3050/3450,Number(newExercise('libro-d-eta-total',0).answer)));
});
